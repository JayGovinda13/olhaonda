-- Medidor de acessos do site, só para o administrador.
-- Sem cookies e sem guardar IP: cada visualização de página vira uma linha com o caminho, a origem (só o domínio),
-- o tipo de aparelho e um código de visitante que muda todo dia (hash do IP + navegador com um sal diário que é apagado
-- no dia seguinte). Assim dá para contar visitantes únicos por dia, mas não para seguir alguém de um dia para o outro.

create table public.page_views (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  env text not null check (env in ('production', 'staging', 'development')),
  path text not null,
  spot_id text,
  referrer text,          -- só o domínio de origem (ex.: google.com); null = direto ou navegação interna
  utm_source text,
  device text not null check (device in ('mobile', 'tablet', 'desktop')),
  browser text not null,
  os text not null,
  entry boolean not null default false, -- primeira página da visita (é nela que a origem conta)
  visitor text not null   -- hash diário, não identifica a pessoa
);
create index page_views_env_created_idx on public.page_views (env, created_at desc);
alter table public.page_views enable row level security; -- sem política: só as funções abaixo leem e escrevem

-- sal do dia (some no dia seguinte, junto com a possibilidade de ligar o código a um IP)
create table public.page_view_salts (
  day date primary key,
  salt text not null
);
alter table public.page_view_salts enable row level security; -- sem política

---------------------------------------------------------------------------
-- Registrar uma visualização (chamada pelo site, inclusive sem login)
---------------------------------------------------------------------------
create function public.track_view(
  p_env text, p_path text, p_referrer text, p_utm text, p_device text, p_browser text, p_os text, p_entry boolean
) returns void
language plpgsql volatile security definer set search_path = '' as $$
declare
  h json := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json;
  ip text := coalesce(h->>'cf-connecting-ip', h->>'x-real-ip', split_part(coalesce(h->>'x-forwarded-for', ''), ',', 1), '');
  ua text := coalesce(h->>'user-agent', '');
  d date := (now() at time zone 'America/Sao_Paulo')::date;
  s text;
  clean_path text := left(split_part(split_part(coalesce(p_path, '/'), '?', 1), '#', 1), 200);
begin
  -- robôs, o próprio admin e a moderação não contam
  if ua ~* '(bot|crawl|spider|slurp|preview|lighthouse|headless|python|curl|wget)' then return; end if;
  if auth.uid() is not null and exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'moderator')) then return; end if;
  if p_env not in ('production', 'staging', 'development') or clean_path !~ '^/' then return; end if;

  select salt into s from public.page_view_salts where day = d;
  if s is null then
    insert into public.page_view_salts (day, salt) values (d, encode(extensions.gen_random_bytes(16), 'hex'))
    on conflict (day) do nothing;
    select salt into s from public.page_view_salts where day = d;
    delete from public.page_view_salts where day < d - 1;
  end if;

  insert into public.page_views (env, path, spot_id, referrer, utm_source, device, browser, os, entry, visitor)
  values (
    p_env,
    clean_path,
    substring(clean_path from '^/pico/([^/]+)'),
    nullif(left(lower(coalesce(p_referrer, '')), 100), ''),
    nullif(left(lower(coalesce(p_utm, '')), 60), ''),
    case when p_device in ('mobile', 'tablet', 'desktop') then p_device else 'desktop' end,
    left(coalesce(nullif(p_browser, ''), 'Outro'), 30),
    left(coalesce(nullif(p_os, ''), 'Outro'), 30),
    coalesce(p_entry, false),
    left(encode(extensions.digest(s || '|' || ip || '|' || ua, 'sha256'), 'hex'), 16)
  );

  -- de vez em quando, apaga o que passou de 13 meses
  if random() < 0.002 then
    delete from public.page_views where created_at < now() - interval '13 months';
  end if;
end $$;
revoke execute on function public.track_view(text, text, text, text, text, text, text, boolean) from public;
grant execute on function public.track_view(text, text, text, text, text, text, text, boolean) to anon, authenticated;

---------------------------------------------------------------------------
-- Painel de acessos (só administrador)
-- p_days: 1 = hoje, 7, 30, 90, 365 (dias até hoje, no horário de Brasília)
---------------------------------------------------------------------------
create function public.admin_traffic(p_days int default 30, p_env text default 'production') returns jsonb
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
  )
  select jsonb_build_object(
    'from', first_day,
    'to', last_day,
    'totals', jsonb_build_object(
      'views', (select count(*) from v),
      'visitors', (select count(*) from (select distinct day, visitor from v) x),
      'visits', (select count(*) from v where entry),
      'now', (select count(distinct visitor) from v where created_at > now() - interval '30 minutes')
    ),
    'previous', jsonb_build_object(
      'views', (select count(*) from prev),
      'visitors', (select count(*) from (select distinct day, visitor from prev) x),
      'visits', (select count(*) from prev where entry)
    ),
    'daily', (
      select jsonb_agg(jsonb_build_object('date', g.d::date, 'views', coalesce(c.views, 0), 'visitors', coalesce(c.visitors, 0)) order by g.d)
      from generate_series(first_day, last_day, interval '1 day') as g(d)
      left join (select day, count(*) views, count(distinct visitor) visitors from v group by day) c on c.day = g.d::date
    ),
    'hours', (
      select jsonb_agg(coalesce(c.views, 0) order by g.h)
      from generate_series(0, 23) as g(h)
      left join (select extract(hour from created_at at time zone tz)::int h, count(*) views from v group by 1) c on c.h = g.h
    ),
    'pages', coalesce((
      select jsonb_agg(jsonb_build_object('key', t.path, 'views', t.views, 'visitors', t.visitors) order by t.views desc)
      from (select path, count(*) views, count(distinct (day, visitor)) visitors from v group by path order by count(*) desc limit 20) t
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
