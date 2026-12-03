-- O administrador nomeia moderadores pelo e-mail: se a pessoa já tem conta, vira moderadora na hora;
-- se ainda não tem, a nomeação fica guardada e vale quando ela criar a conta e confirmar o e-mail.

create table public.moderator_nominations (
  email text primary key check (email = lower(email)),
  created_by uuid references public.profiles on delete set null,
  created_at timestamptz not null default now()
);
alter table public.moderator_nominations enable row level security; -- sem política: só as funções abaixo

-- aplica a nomeação guardada (só com e-mail confirmado: ninguém vira moderador por digitar o e-mail de outra pessoa)
create function public.apply_moderator_nomination(uid uuid, mail text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if mail is null then return; end if;
  if exists (select 1 from public.moderator_nominations where email = lower(mail)) then
    update public.profiles set role = 'moderator' where id = uid and role = 'user';
    delete from public.moderator_nominations where email = lower(mail);
  end if;
end $$;
revoke execute on function public.apply_moderator_nomination(uuid, text) from public, anon, authenticated;

create function public.apply_nomination_on_confirm() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email_confirmed_at is not null and old.email_confirmed_at is null then
    perform public.apply_moderator_nomination(new.id, new.email);
  end if;
  return new;
end $$;
create trigger apply_nomination_on_confirm after update of email_confirmed_at on auth.users
  for each row execute function public.apply_nomination_on_confirm();

-- cadastro já com e-mail confirmado (ex.: login social) também aplica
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
  if new.email_confirmed_at is not null then perform public.apply_moderator_nomination(new.id, new.email); end if;
  return new;
end $$;

-- nomear: devolve 'promovido' (já tinha conta) ou 'pendente' (vale quando criar a conta)
create function public.admin_nominate_moderator(p_email text) returns text
language plpgsql security definer set search_path = '' as $$
declare mail text := lower(btrim(coalesce(p_email, ''))); uid uuid; cur text;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  if mail !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(mail) > 254 then raise exception 'Escreva um e-mail válido.'; end if;
  select id into uid from auth.users where lower(email) = mail;
  if uid is not null then
    select role into cur from public.profiles where id = uid;
    if cur = 'admin' then raise exception 'Essa pessoa já é administradora.'; end if;
    update public.profiles set role = 'moderator' where id = uid;
    insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), uid, 'promoveu');
    return 'promovido';
  end if;
  insert into public.moderator_nominations (email, created_by) values (mail, auth.uid()) on conflict (email) do nothing;
  insert into public.admin_audit (admin_id, target_id, action) values (auth.uid(), null, 'promoveu');
  return 'pendente';
end $$;

create function public.admin_cancel_nomination(p_email text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  delete from public.moderator_nominations where email = lower(btrim(coalesce(p_email, '')));
end $$;
revoke execute on function public.admin_nominate_moderator(text), public.admin_cancel_nomination(text) from public, anon;
grant execute on function public.admin_nominate_moderator(text), public.admin_cancel_nomination(text) to authenticated;

-- a visão do admin ganha as nomeações pendentes (só o administrador vê)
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
    'nominations', case when public.is_admin()
      then coalesce((select jsonb_agg(email order by created_at desc) from public.moderator_nominations), '[]'::jsonb)
      else '[]'::jsonb end,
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
