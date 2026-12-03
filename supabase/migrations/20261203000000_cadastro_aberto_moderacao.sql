-- Cadastro aberto: qualquer pessoa cria conta e já entra no fórum, nos favoritos e nos avisos.
-- "approved_at" passa a significar "conta ativa"; suspender uma pessoa (approved_at = null) tira o acesso dela.
-- Também entram as ferramentas de moderação para o administrador: denúncias, conteúdo recente, papéis e remoção de contas.

---------------------------------------------------------------------------
-- 1. Sem convites
---------------------------------------------------------------------------
drop trigger if exists a_require_invite on auth.users;
drop function if exists public.require_invite();

-- toda conta nova nasce ativa
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  wanted text := lower(nullif(meta ->> 'username', ''));
  terms text := nullif(left(meta ->> 'terms_version', 20), '');
begin
  if wanted is not null and (wanted !~ '^[a-z0-9_.]{3,24}$' or public.username_reserved(wanted) or exists (select 1 from public.profiles where username = wanted)) then
    wanted := null;
  end if;
  insert into public.profiles (id, display_name, avatar_url, username, city, modality, level, terms_version, terms_accepted_at, approved_at)
  values (
    new.id,
    left(coalesce(meta ->> 'display_name', meta ->> 'full_name', meta ->> 'name', split_part(new.email, '@', 1), 'Surfista'), 60),
    meta ->> 'avatar_url',
    wanted,
    left(nullif(meta ->> 'city', ''), 60),
    case when meta ->> 'modality' in ('surf', 'bodyboard', 'ambos') then meta ->> 'modality' end,
    case when meta ->> 'level' in ('iniciante', 'intermediario', 'avancado') then meta ->> 'level' end,
    terms,
    case when terms is not null then now() end,
    now()
  );
  return new;
end $$;

-- quem estava esperando liberação passa a ter acesso (menos quem foi suspenso de propósito)
update public.profiles p set approved_at = now()
where approved_at is null and role = 'user'
  and not exists (select 1 from public.admin_audit a where a.target_id = p.id and a.action = 'bloqueou');

---------------------------------------------------------------------------
-- 2. Limite de postagens (contra spam): 8 mensagens a cada 10 minutos para quem não é moderação
---------------------------------------------------------------------------
create function public.limit_post_rate() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if pg_trigger_depth() > 1 or auth.uid() is null or public.is_moderator() then return new; end if;
  select (select count(*) from public.forum_threads where author_id = auth.uid() and created_at > now() - interval '10 minutes')
       + (select count(*) from public.forum_posts where author_id = auth.uid() and created_at > now() - interval '10 minutes') into n;
  if n >= 8 then raise exception 'Você está postando rápido demais. Espere uns minutos e tente de novo.' using errcode = 'P0001'; end if;
  return new;
end $$;
create trigger forum_threads_rate before insert on public.forum_threads for each row execute function public.limit_post_rate();
create trigger forum_posts_rate before insert on public.forum_posts for each row execute function public.limit_post_rate();

---------------------------------------------------------------------------
-- 3. Denúncias
---------------------------------------------------------------------------
create table public.reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null default auth.uid() references public.profiles on delete cascade,
  kind text not null check (kind in ('thread', 'post')),
  target_id uuid not null,
  reason text not null check (char_length(reason) between 3 and 500),
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  resolved_by uuid references public.profiles on delete set null,
  resolution text check (resolution in ('apagado', 'dispensado')),
  unique (reporter_id, kind, target_id)
);
alter table public.reports enable row level security; -- sem política: só as funções abaixo

create function public.report_content(p_kind text, p_target uuid, p_reason text) returns void
language plpgsql security definer set search_path = '' as $$
declare author uuid;
begin
  if not public.is_member() then raise exception 'Entre na sua conta para denunciar.' using errcode = '42501'; end if;
  if p_kind = 'thread' then select author_id into author from public.forum_threads where id = p_target;
  elsif p_kind = 'post' then select author_id into author from public.forum_posts where id = p_target;
  else raise exception 'Tipo inválido.'; end if;
  if not found then raise exception 'Mensagem não encontrada.'; end if;
  if author = auth.uid() then raise exception 'Você não pode denunciar a sua própria mensagem.'; end if;
  insert into public.reports (kind, target_id, reason, reporter_id) values (p_kind, p_target, left(btrim(p_reason), 500), auth.uid())
  on conflict (reporter_id, kind, target_id) do nothing;
end $$;
revoke execute on function public.report_content(text, uuid, text) from public, anon;
grant execute on function public.report_content(text, uuid, text) to authenticated;

---------------------------------------------------------------------------
-- 4. Ferramentas do administrador
---------------------------------------------------------------------------
alter table public.admin_audit drop constraint if exists admin_audit_action_check;
alter table public.admin_audit add constraint admin_audit_action_check
  check (action in ('liberou', 'bloqueou', 'editou', 'apagou', 'dispensou', 'promoveu', 'removeu'));

create or replace function public.admin_overview() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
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
        'id', p.id, 'name', p.display_name, 'username', p.username, 'email', u.email, 'city', p.city,
        'createdAt', p.created_at, 'emailConfirmed', u.email_confirmed_at is not null,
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

-- apaga uma mensagem (tópico ou resposta) pela moderação
create function public.admin_delete_content(p_kind text, p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare author uuid;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  if p_kind = 'thread' then delete from public.forum_threads where id = p_id and kind = 'user' returning author_id into author;
  elsif p_kind = 'post' then delete from public.forum_posts where id = p_id returning author_id into author;
  else raise exception 'Tipo inválido.'; end if;
  if not found then raise exception 'Mensagem não encontrada.'; end if;
  update public.reports set resolved_at = now(), resolved_by = auth.uid(), resolution = 'apagado' where kind = p_kind and target_id = p_id and resolved_at is null;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), author, 'apagou');
end $$;

-- fecha uma denúncia sem apagar nada
create function public.admin_dismiss_report(p_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  update public.reports set resolved_at = now(), resolved_by = auth.uid(), resolution = 'dispensado' where id = p_id and resolved_at is null;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), null, 'dispensou');
end $$;

-- moderador pode apagar mensagens (a política do fórum já deixa); o administrador escolhe quem é
create function public.admin_set_role(target uuid, new_role text) returns void
language plpgsql security definer set search_path = '' as $$
declare cur text;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  if new_role not in ('user', 'moderator') then raise exception 'Papel inválido.'; end if;
  select role into cur from public.profiles where id = target;
  if not found then raise exception 'Pessoa não encontrada.'; end if;
  if cur = 'admin' then raise exception 'Administradores não mudam de papel por aqui.'; end if;
  update public.profiles set role = new_role where id = target;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), target, 'promoveu');
end $$;

-- remove a conta e tudo o que a pessoa escreveu (spam, abuso)
create function public.admin_delete_user(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare cur text;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  if target = auth.uid() then raise exception 'Você não pode remover a sua própria conta por aqui.'; end if;
  select role into cur from public.profiles where id = target;
  if not found then raise exception 'Pessoa não encontrada.'; end if;
  if cur = 'admin' then raise exception 'Administradores não podem ser removidos por aqui.'; end if;
  delete from auth.users where id = target;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), null, 'removeu');
end $$;

revoke execute on function public.admin_delete_content(text, uuid), public.admin_dismiss_report(bigint), public.admin_set_role(uuid, text), public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_delete_content(text, uuid), public.admin_dismiss_report(bigint), public.admin_set_role(uuid, text), public.admin_delete_user(uuid) to authenticated;

---------------------------------------------------------------------------
-- 5. Limpeza dos convites
---------------------------------------------------------------------------
drop function if exists public.invite_valid(text);
drop function if exists public.admin_create_invite(text, int, int);
drop function if exists public.admin_revoke_invite(text);
drop function if exists public.my_invite();
drop function if exists public.my_invite_renew();
drop function if exists public.invite_ok(public.invites);
drop table if exists public.invite_uses;
drop table if exists public.invites;
