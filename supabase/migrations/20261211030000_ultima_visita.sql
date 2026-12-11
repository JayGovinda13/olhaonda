-- Última visita de cada conta.
--
-- O "último login" do Supabase (auth.users.last_sign_in_at) só muda quando a pessoa digita a senha
-- ou entra pelo Google de novo. Quem fica com a sessão salva no celular usa o site todo dia e
-- continua com o login de semanas atrás. Aqui guardamos quando a conta abriu o site por último.
--
-- user_last_seen: uma linha por conta, sem nenhuma política de leitura (só as funções abaixo leem).
-- touch_last_seen(): o site chama ao abrir com a conta aberta; grava no máximo a cada 10 minutos.
-- admin_overview() e admin_user_detail(): o administrador recebe lastSeenAt junto com lastSignInAt.

create table public.user_last_seen (
  user_id uuid primary key references auth.users (id) on delete cascade,
  last_seen_at timestamptz not null default now()
);
alter table public.user_last_seen enable row level security;

-- começa com o último login, para ninguém aparecer sem data
insert into public.user_last_seen (user_id, last_seen_at)
select id, last_sign_in_at from auth.users where last_sign_in_at is not null
on conflict do nothing;

create or replace function public.touch_last_seen() returns void
language sql volatile security definer set search_path = '' as $$
  insert into public.user_last_seen (user_id, last_seen_at)
  select auth.uid(), now() where auth.uid() is not null
  on conflict (user_id) do update set last_seen_at = excluded.last_seen_at
  where public.user_last_seen.last_seen_at < now() - interval '10 minutes';
$$;
revoke execute on function public.touch_last_seen() from public, anon;
grant execute on function public.touch_last_seen() to authenticated;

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
      ) || case when public.is_admin() then jsonb_build_object(
        'lastSignInAt', u.last_sign_in_at,
        'lastSeenAt', s.last_seen_at,
        'source', a.utm_source,
        'threads', (select count(*) from public.forum_threads t where t.author_id = p.id and t.kind = 'user'),
        'posts', (select count(*) from public.forum_posts po where po.author_id = p.id),
        'favorites', (select count(*) from public.favorite_spots f where f.user_id = p.id),
        'reportsAgainst', (
          (select count(*) from public.reports r join public.forum_threads t on r.kind = 'thread' and t.id = r.target_id where t.author_id = p.id)
          + (select count(*) from public.reports r join public.forum_posts po on r.kind = 'post' and po.id = r.target_id where po.author_id = p.id))
      ) else '{}'::jsonb end
      order by p.created_at desc)
      from (select * from public.profiles order by created_at desc limit 500) p
      join auth.users u on u.id = p.id
      left join public.signup_attribution a on a.user_id = p.id
      left join public.user_last_seen s on s.user_id = p.id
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

create or replace function public.admin_user_detail(target uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  result jsonb;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  if not exists (select 1 from public.profiles where id = target) then
    raise exception 'Conta não encontrada.' using errcode = 'P0002';
  end if;

  select jsonb_build_object(
    'id', p.id,
    'name', p.display_name,
    'username', p.username,
    'role', p.role,
    'city', p.city,
    'modality', p.modality,
    'level', p.level,
    'bio', p.bio,
    'instagram', p.instagram,
    'avatarUrl', p.avatar_url,
    'isPhotographer', p.is_photographer,
    'paymentsConnected', p.payments_connected,
    'createdAt', p.created_at,
    'approvedAt', p.approved_at,
    'approvedBy', (select ap.display_name from public.profiles ap where ap.id = p.approved_by),
    'termsAcceptedAt', p.terms_accepted_at,
    'termsVersion', p.terms_version,
    'email', u.email,
    'emailConfirmedAt', u.email_confirmed_at,
    'lastSignInAt', u.last_sign_in_at,
    'lastSeenAt', (select s.last_seen_at from public.user_last_seen s where s.user_id = p.id),
    'signInMethods', coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb),
    'origin', (
      select jsonb_build_object(
        'source', a.utm_source, 'medium', a.utm_medium, 'campaign', a.utm_campaign,
        'content', a.utm_content, 'term', a.utm_term, 'firstSeenAt', a.first_seen_at)
      from public.signup_attribution a where a.user_id = p.id),
    'forum', jsonb_build_object(
      'threads', (select count(*) from public.forum_threads t where t.author_id = p.id and t.kind = 'user'),
      'posts', (select count(*) from public.forum_posts po where po.author_id = p.id),
      'lastAt', (select max(x) from (
        select max(t.created_at) x from public.forum_threads t where t.author_id = p.id and t.kind = 'user'
        union all select max(po.created_at) from public.forum_posts po where po.author_id = p.id) m),
      'reportsMade', (select count(*) from public.reports r where r.reporter_id = p.id),
      'reportsAgainst', (
        (select count(*) from public.reports r join public.forum_threads t on r.kind = 'thread' and t.id = r.target_id where t.author_id = p.id)
        + (select count(*) from public.reports r join public.forum_posts po on r.kind = 'post' and po.id = r.target_id where po.author_id = p.id)),
      'recent', coalesce((
        select jsonb_agg(to_jsonb(x) order by x."createdAt" desc) from (
          (select 'thread' as kind, t.id, t.id as "threadId", left(t.title || ': ' || t.body, 200) as excerpt, t.created_at as "createdAt"
             from public.forum_threads t where t.author_id = p.id and t.kind = 'user' order by t.created_at desc limit 10)
          union all
          (select 'post', po.id, po.thread_id, left(po.body, 200), po.created_at
             from public.forum_posts po where po.author_id = p.id order by po.created_at desc limit 10)
          order by 5 desc limit 10
        ) x), '[]'::jsonb)
    ),
    'favorites', coalesce((
      select jsonb_agg(jsonb_build_object('spotId', f.spot_id, 'notify', f.notify, 'createdAt', f.created_at) order by f.created_at desc)
      from public.favorite_spots f where f.user_id = p.id), '[]'::jsonb),
    'alerts', jsonb_build_object(
      'notifications', (select count(*) from public.notifications n where n.user_id = p.id),
      'lastNotificationAt', (select max(n.created_at) from public.notifications n where n.user_id = p.id),
      'pushDevices', (select count(*) from public.push_subscriptions s where s.user_id = p.id),
      'whatsapp', (
        select jsonb_build_object('enabled', w.enabled and w.opted_out_at is null, 'verifiedAt', w.verified_at, 'optedOutAt', w.opted_out_at)
        from public.whatsapp_contacts w where w.user_id = p.id)
    ),
    'photos', jsonb_build_object(
      'sessions', (select count(*) from public.photo_sessions s where s.photographer_id = p.id),
      'ordersPaid', (select count(*) from public.orders o where o.buyer_id = p.id and o.status = 'paid'),
      'spentCents', (select coalesce(sum(o.total_cents), 0) from public.orders o where o.buyer_id = p.id and o.status = 'paid'),
      'salesPaid', (select count(*) from public.orders o where o.photographer_id = p.id and o.status = 'paid')
    ),
    'audit', coalesce((
      select jsonb_agg(jsonb_build_object('at', a.created_at, 'action', a.action, 'admin', ap.display_name) order by a.created_at desc)
      from (select * from public.admin_audit where target_id = p.id order by created_at desc limit 20) a
      left join public.profiles ap on ap.id = a.admin_id), '[]'::jsonb)
  ) into result
  from public.profiles p join auth.users u on u.id = p.id
  where p.id = target;

  return result;
end $$;
