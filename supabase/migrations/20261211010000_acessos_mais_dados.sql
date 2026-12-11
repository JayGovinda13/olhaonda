-- Painel de acessos com mais dados (só administrador).
--
-- O que passa a ser registrado em cada página vista (continua sem cookies e sem IP):
--   - utm_medium e utm_campaign, além do utm_source que já era guardado (só na primeira página da visita);
--   - member: se quem viu estava com a conta aberta (sim/não). Não guarda qual conta.
-- A política de privacidade foi atualizada para dizer isso.
--
-- O que o painel passa a calcular com o que já existe:
--   - visitas reconstruídas pelo código diário do visitante (pausa de 30 min = visita nova),
--     para tempo médio por visita e visitas de uma página só;
--   - páginas de entrada, seções do site, dias da semana;
--   - cadastros no período (total, por dia e por origem), para a taxa de conversão.

alter table public.page_views
  add column utm_medium text,
  add column utm_campaign text,
  add column member boolean; -- null nas linhas de antes desta mudança (não se sabe)

---------------------------------------------------------------------------
-- Registrar uma visualização: dois parâmetros novos, com padrão (o site antigo, ainda aberto em alguma aba, continua funcionando)
---------------------------------------------------------------------------
drop function public.track_view(text, text, text, text, text, text, text, boolean);

create function public.track_view(
  p_env text, p_path text, p_referrer text, p_utm text, p_device text, p_browser text, p_os text, p_entry boolean,
  p_medium text default null, p_campaign text default null
) returns void
language plpgsql volatile security definer set search_path = '' as $$
declare
  h json := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json;
  ip text := coalesce(h->>'cf-connecting-ip', h->>'x-real-ip', split_part(coalesce(h->>'x-forwarded-for', ''), ',', 1), '');
  ua text := coalesce(h->>'user-agent', '');
  d date := (now() at time zone 'America/Sao_Paulo')::date;
  s text;
  clean_path text := left(split_part(split_part(coalesce(p_path, '/'), '?', 1), '#', 1), 200);
  -- valores de link: curtos, minúsculos e nunca um e-mail
  clean_medium text := nullif(left(lower(btrim(coalesce(p_medium, ''))), 60), '');
  clean_campaign text := nullif(left(lower(btrim(coalesce(p_campaign, ''))), 100), '');
begin
  -- robôs, o próprio admin e a moderação não contam
  if ua ~* '(bot|crawl|spider|slurp|preview|lighthouse|headless|python|curl|wget)' then return; end if;
  if auth.uid() is not null and exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'moderator')) then return; end if;
  if p_env not in ('production', 'staging', 'development') or clean_path !~ '^/' then return; end if;
  if position('@' in coalesce(clean_medium, '')) > 0 then clean_medium := null; end if;
  if position('@' in coalesce(clean_campaign, '')) > 0 then clean_campaign := null; end if;

  select salt into s from public.page_view_salts where day = d;
  if s is null then
    insert into public.page_view_salts (day, salt) values (d, encode(extensions.gen_random_bytes(16), 'hex'))
    on conflict (day) do nothing;
    select salt into s from public.page_view_salts where day = d;
    delete from public.page_view_salts where day < d - 1;
  end if;

  insert into public.page_views (env, path, spot_id, referrer, utm_source, utm_medium, utm_campaign, device, browser, os, entry, member, visitor)
  values (
    p_env,
    clean_path,
    substring(clean_path from '^/pico/([^/]+)'),
    nullif(left(lower(coalesce(p_referrer, '')), 100), ''),
    case when position('@' in coalesce(p_utm, '')) > 0 then null else nullif(left(lower(coalesce(p_utm, '')), 60), '') end,
    clean_medium,
    clean_campaign,
    case when p_device in ('mobile', 'tablet', 'desktop') then p_device else 'desktop' end,
    left(coalesce(nullif(p_browser, ''), 'Outro'), 30),
    left(coalesce(nullif(p_os, ''), 'Outro'), 30),
    coalesce(p_entry, false),
    auth.uid() is not null,
    left(encode(extensions.digest(s || '|' || ip || '|' || ua, 'sha256'), 'hex'), 16)
  );

  -- de vez em quando, apaga o que passou de 13 meses
  if random() < 0.002 then
    delete from public.page_views where created_at < now() - interval '13 months';
  end if;
end $$;
revoke execute on function public.track_view(text, text, text, text, text, text, text, boolean, text, text) from public;
grant execute on function public.track_view(text, text, text, text, text, text, text, boolean, text, text) to anon, authenticated;

---------------------------------------------------------------------------
-- Painel de acessos (só administrador)
---------------------------------------------------------------------------
create or replace function public.admin_traffic(p_days int default 30, p_env text default 'production') returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  tz constant text := 'America/Sao_Paulo';
  n int := greatest(1, least(coalesce(p_days, 30), 400));
  last_day date := (now() at time zone tz)::date;
  first_day date := last_day - (n - 1);
  t0 timestamptz := (first_day::timestamp) at time zone tz;
  p0 timestamptz := ((first_day - n)::timestamp) at time zone tz;
  result jsonb;
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;

  with v as (
    select *, (created_at at time zone tz)::date as day from public.page_views where env = p_env and created_at >= t0
  ),
  prev as (
    select *, (created_at at time zone tz)::date as day from public.page_views where env = p_env and created_at >= p0 and created_at < t0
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
      'signups', (select count(*) from su where created_at < t0)
    ),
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
revoke execute on function public.admin_traffic(int, text) from public;
grant execute on function public.admin_traffic(int, text) to authenticated;
