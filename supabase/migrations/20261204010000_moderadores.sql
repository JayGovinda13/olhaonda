-- A moderação (administradores e moderadores) trata denúncias, apaga mensagens e suspende contas.
-- Só o administrador edita perfis, muda papéis e remove contas. Moderador não vê o e-mail das pessoas.

create or replace function public.admin_overview() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  return jsonb_build_object(
    'stats', jsonb_build_object(
      'users', (select count(*) from public.profiles),
      'active', (select count(*) from public.profiles where approved_at is not null),
      'suspended', (select count(*) from public.profiles where approved_at is null and role = 'user'),
      'new7d', (select count(*) from public.profiles where created_at > now() - interval '7 days'),
      'newToday', (select count(*) from public.profiles where created_at > now() - interval '1 day'),
      'threads', (select count(*) from public.forum_threads where kind = 'user'),
      'posts', (select count(*) from public.forum_posts),
      'favorites', (select count(distinct user_id) from public.favorite_spots),
      'openReports', (select count(*) from public.reports where resolved_at is null)
    ),
    'users', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', p.id, 'name', p.display_name, 'username', p.username,
        'email', case when public.is_admin() then u.email else '' end,
        'city', p.city, 'createdAt', p.created_at, 'emailConfirmed', u.email_confirmed_at is not null,
        'approvedAt', p.approved_at, 'role', p.role
      ) order by p.created_at desc)
      from (select * from public.profiles order by created_at desc limit 500) p join auth.users u on u.id = p.id
    ), '[]'::jsonb),
    'reports', coalesce((
      select jsonb_agg(to_jsonb(x) order by x."createdAt" desc) from (
        select r.id, r.kind, r.target_id as "targetId", r.reason, r.created_at as "createdAt", rp.display_name as reporter,
          case r.kind when 'thread' then t.author_id else po.author_id end as "authorId",
          case r.kind when 'thread' then ta.display_name else pa.display_name end as author,
          left(case r.kind when 'thread' then t.title || ': ' || t.body else po.body end, 240) as excerpt,
          case r.kind when 'thread' then t.id else po.thread_id end as "threadId"
        from public.reports r
        left join public.profiles rp on rp.id = r.reporter_id
        left join public.forum_threads t on r.kind = 'thread' and t.id = r.target_id
        left join public.profiles ta on ta.id = t.author_id
        left join public.forum_posts po on r.kind = 'post' and po.id = r.target_id
        left join public.profiles pa on pa.id = po.author_id
        where r.resolved_at is null and (t.id is not null or po.id is not null)
        order by r.created_at desc limit 50
      ) x
    ), '[]'::jsonb),
    'recent', coalesce((
      select jsonb_agg(to_jsonb(x) order by x."createdAt" desc) from (
        (select 'thread' as kind, t.id, t.id as "threadId", t.author_id as "authorId", p.display_name as author, left(t.title || ': ' || t.body, 240) as excerpt, t.created_at as "createdAt"
           from public.forum_threads t left join public.profiles p on p.id = t.author_id where t.kind = 'user' order by t.created_at desc limit 30)
        union all
        (select 'post', po.id, po.thread_id, po.author_id, p.display_name, left(po.body, 240), po.created_at
           from public.forum_posts po left join public.profiles p on p.id = po.author_id order by po.created_at desc limit 30)
      ) x
    ), '[]'::jsonb),
    'topSpots', coalesce((
      select jsonb_agg(jsonb_build_object('spotId', t.spot_id, 'count', t.n) order by t.n desc, t.spot_id)
      from (select spot_id, count(*) n from public.favorite_spots group by spot_id order by count(*) desc, spot_id limit 20) t
    ), '[]'::jsonb),
    'audit', coalesce((
      select jsonb_agg(jsonb_build_object('at', a.created_at, 'action', a.action, 'admin', ap.display_name, 'target', tp.display_name) order by a.created_at desc)
      from (select * from public.admin_audit order by created_at desc limit 30) a
      left join public.profiles ap on ap.id = a.admin_id
      left join public.profiles tp on tp.id = a.target_id
    ), '[]'::jsonb)
  );
end $$;

create or replace function public.admin_delete_content(p_kind text, p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare author uuid;
begin
  if not public.is_moderator() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  if p_kind = 'thread' then delete from public.forum_threads where id = p_id and kind = 'user' returning author_id into author;
  elsif p_kind = 'post' then delete from public.forum_posts where id = p_id returning author_id into author;
  else raise exception 'Tipo inválido.'; end if;
  if not found then raise exception 'Mensagem não encontrada.'; end if;
  update public.reports set resolved_at = now(), resolved_by = auth.uid(), resolution = 'apagado' where kind = p_kind and target_id = p_id and resolved_at is null;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), author, 'apagou');
end $$;

create or replace function public.admin_dismiss_report(p_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  update public.reports set resolved_at = now(), resolved_by = auth.uid(), resolution = 'dispensado' where id = p_id and resolved_at is null;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), null, 'dispensou');
end $$;

-- suspender e reativar: moderação (só contas de usuário comum; a função já recusa administradores e moderadores)
create or replace function public.admin_set_access(target uuid, allow boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare p public.profiles;
begin
  if not public.is_moderator() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  select * into p from public.profiles where id = target;
  if not found then raise exception 'Pessoa não encontrada.'; end if;
  if p.role <> 'user' then raise exception 'Administradores e moderadores já têm acesso.'; end if;
  if allow then
    if p.approved_at is not null then return; end if;
    update public.profiles set approved_at = now(), approved_by = auth.uid() where id = target;
  else
    if p.approved_at is null then return; end if;
    update public.profiles set approved_at = null, approved_by = null where id = target;
  end if;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), target, case when allow then 'liberou' else 'bloqueou' end);
end $$;
