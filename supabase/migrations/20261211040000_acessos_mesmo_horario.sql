-- Acessos: a comparação com o período anterior vai até o mesmo horário.
--
-- Antes, "Hoje até 16:50" era comparado com o dia de ontem inteiro (e "7 dias" com os 7 dias
-- anteriores inteiros), então o período atual parecia sempre pior. Agora o período anterior para no
-- mesmo horário, n dias antes: hoje até 16:50 x ontem até 16:50; 7 dias até agora x os 7 dias
-- anteriores até 16:50 de 7 dias atrás. Vale para visitantes, visualizações, visitas e cadastros.
-- O painel recebe previousUntil para mostrar até que hora foi a comparação.

create or replace function public.admin_traffic(p_days int default 30, p_env text default 'production') returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  tz constant text := 'America/Sao_Paulo';
  n int := greatest(1, least(coalesce(p_days, 30), 400));
  last_day date := (now() at time zone tz)::date;
  first_day date := last_day - (n - 1);
  t0 timestamptz := (first_day::timestamp) at time zone tz;
  p0 timestamptz := ((first_day - n)::timestamp) at time zone tz;
  -- o período anterior vai só até o mesmo horário de hoje, n dias antes (compara igual com igual)
  p1 timestamptz := now() - make_interval(days => n);
  result jsonb;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;

  with v as (
    select *, (created_at at time zone tz)::date as day from public.page_views where env = p_env and created_at >= t0
  ),
  prev as (
    select *, (created_at at time zone tz)::date as day from public.page_views where env = p_env and created_at >= p0 and created_at < p1
  ),
  -- visitas reconstruídas: mesmo visitante no mesmo dia, nova visita depois de 30 min parado
  marks as (
    select day, visitor, created_at,
      case when lag(created_at) over w is null or created_at - lag(created_at) over w > interval '30 minutes' then 1 else 0 end as starts
    from v window w as (partition by day, visitor order by created_at)
  ),
  sess as (
    select count(*) as pages, extract(epoch from max(created_at) - min(created_at)) as secs
    from (select *, sum(starts) over (partition by day, visitor order by created_at) as sid from marks) m
    group by day, visitor, sid
  ),
  -- cadastros (o banco é de um ambiente só; o painel mostra quando o filtro é o do próprio site)
  su as (
    select p.created_at, (p.created_at at time zone tz)::date as day, a.utm_source
    from public.profiles p left join public.signup_attribution a on a.user_id = p.id
    where p.created_at >= p0
  )
  select jsonb_build_object(
    'from', first_day,
    'to', last_day,
    'totals', jsonb_build_object(
      'views', (select count(*) from v),
      'visitors', (select count(*) from (select distinct day, visitor from v) x),
      'visits', (select count(*) from v where entry),
      'now', (select count(distinct visitor) from v where created_at > now() - interval '30 minutes'),
      'signups', (select count(*) from su where created_at >= t0),
      'sessions', (select count(*) from sess),
      'bounces', (select count(*) from sess where pages = 1),
      'avgSeconds', coalesce((select round(avg(secs)) from sess), 0),
      'memberViews', (select count(*) from v where member),
      'guestViews', (select count(*) from v where member = false)
    ),
    'previous', jsonb_build_object(
      'views', (select count(*) from prev),
      'visitors', (select count(*) from (select distinct day, visitor from prev) x),
      'visits', (select count(*) from prev where entry),
      'signups', (select count(*) from su where created_at < p1)
    ),
    'previousUntil', p1,
    'daily', (
      select jsonb_agg(jsonb_build_object('date', g.d::date, 'views', coalesce(c.views, 0), 'visitors', coalesce(c.visitors, 0), 'signups', coalesce(s.n, 0)) order by g.d)
      from generate_series(first_day, last_day, interval '1 day') as g(d)
      left join (select day, count(*) views, count(distinct visitor) visitors from v group by day) c on c.day = g.d::date
      left join (select day, count(*) n from su where created_at >= t0 group by day) s on s.day = g.d::date
    ),
    'hours', (
      select jsonb_agg(coalesce(c.views, 0) order by g.h)
      from generate_series(0, 23) as g(h)
      left join (select extract(hour from created_at at time zone tz)::int h, count(*) views from v group by 1) c on c.h = g.h
    ),
    -- 0 = domingo
    'weekdays', (
      select jsonb_agg(coalesce(c.views, 0) order by g.w)
      from generate_series(0, 6) as g(w)
      left join (select extract(dow from day)::int w, count(*) views from v group by 1) c on c.w = g.w
    ),
    'pages', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.path, 'views', t.views, 'visitors', t.visitors) order by t.views desc)
      from (select path, count(*) views, count(distinct (day, visitor)) visitors from v group by path order by count(*) desc limit 20) t
    ), '[]'::jsonb),
    'entries', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.path, 'views', t.views) order by t.views desc)
      from (select path, count(*) views from v where entry group by path order by count(*) desc limit 15) t
    ), '[]'::jsonb),
    'sections', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.k, 'views', t.views) order by t.views desc)
      from (
        select case
          when path = '/' then 'inicio'
          when path ~ '^/pico/[^/]+/forum' or path ~ '^/forum(/|$)' then 'forum'
          when path ~ '^/pico/' then 'previsao'
          when path ~ '^/guia(/|$)' then 'guia'
          when path ~ '^/fotos(/|$)' then 'fotos'
          when path ~ '^/(cadastro|perfil|meus-picos|redefinir-senha)$' then 'conta'
          when path ~ '^/(sobre|regras|privacidade)$' then 'institucional'
          else 'outras' end k,
          count(*) views
        from v group by 1
      ) t
    ), '[]'::jsonb),
    'spots', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.spot_id, 'views', t.views, 'visitors', t.visitors) order by t.views desc)
      from (select spot_id, count(*) views, count(distinct (day, visitor)) visitors from v where spot_id is not null group by spot_id order by count(*) desc limit 20) t
    ), '[]'::jsonb),
    'sources', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.k, 'views', t.views) order by t.views desc)
      from (select coalesce(referrer, '') k, count(*) views from v where entry group by 1 order by count(*) desc limit 15) t
    ), '[]'::jsonb),
    'campaigns', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.utm_source, 'views', t.views) order by t.views desc)
      from (select utm_source, count(*) views from v where entry and utm_source is not null group by 1 order by count(*) desc limit 10) t
    ), '[]'::jsonb),
    'mediums', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.utm_medium, 'views', t.views) order by t.views desc)
      from (select utm_medium, count(*) views from v where entry and utm_medium is not null group by 1 order by count(*) desc limit 10) t
    ), '[]'::jsonb),
    'campaignNames', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.utm_campaign, 'views', t.views) order by t.views desc)
      from (select utm_campaign, count(*) views from v where entry and utm_campaign is not null group by 1 order by count(*) desc limit 10) t
    ), '[]'::jsonb),
    'signupSources', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.k, 'views', t.n) order by t.n desc)
      from (select coalesce(lower(utm_source), '') k, count(*) n from su where created_at >= t0 group by 1 order by count(*) desc limit 10) t
    ), '[]'::jsonb),
    'devices', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.device, 'views', t.views) order by t.views desc)
      from (select device, count(*) views from v group by 1) t
    ), '[]'::jsonb),
    'browsers', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.browser, 'views', t.views) order by t.views desc)
      from (select browser, count(*) views from v group by 1 order by count(*) desc limit 8) t
    ), '[]'::jsonb),
    'systems', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.os, 'views', t.views) order by t.views desc)
      from (select os, count(*) views from v group by 1 order by count(*) desc limit 8) t
    ), '[]'::jsonb)
  ) into result;
  return result;
end $$;
