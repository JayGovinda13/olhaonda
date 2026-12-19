-- E-mails para trazer gente de volta:
--   1. Lembrete de confirmação: quem se cadastrou e não confirmou o e-mail recebe o link de novo
--      (1 dia depois e 4 dias depois; no máximo 2 lembretes). Usa o próprio e-mail de confirmação do Supabase Auth.
--   2. "Volta pro mar": quem confirmou mas não abre o site há 30 dias recebe um e-mail com os seus picos
--      (no máximo 1 a cada 45 dias e 3 no total). Sai pelo Resend (segredos RESEND_API_KEY e EMAIL_FROM).
-- Todo e-mail do 2 tem link de descadastro (email_unsubscribe). Quem se descadastra não recebe mais nenhum dos dois.
--
-- Quem dispara é a função email-lifecycle, chamada pelo pg_cron todo dia às 10:07 (Brasília).
-- Ela só envia de verdade com o segredo EMAIL_LIFECYCLE_ENABLED=true; sem ele, só conta quem receberia.
-- Depois de aplicar, rode UMA vez no SQL Editor:
--   select vault.create_secret('https://<ref>.supabase.co/functions/v1/email-lifecycle', 'email_lifecycle_url');

-- Preferência de e-mail de cada conta: token do link de descadastro e se a pessoa saiu.
create table public.email_prefs (
  user_id uuid primary key references auth.users (id) on delete cascade,
  unsubscribe_token uuid not null unique default gen_random_uuid(),
  opted_out_at timestamptz
);
alter table public.email_prefs enable row level security;

-- Cada e-mail enviado (para não repetir e para o administrador acompanhar). Apagado junto com a conta.
create table public.email_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('confirm_reminder', 'comeback')),
  sent_at timestamptz not null default now()
);
create index email_log_user_kind on public.email_log (user_id, kind, sent_at desc);
alter table public.email_log enable row level security;
-- sem políticas: só as funções abaixo (security definer) leem e escrevem

-- Descadastro pelo link do e-mail (sem precisar entrar na conta).
create or replace function public.email_unsubscribe(token uuid) returns boolean
language plpgsql volatile security definer set search_path = '' as $$
declare
  n int;
begin
  update public.email_prefs set opted_out_at = coalesce(opted_out_at, now()) where unsubscribe_token = token;
  get diagnostics n = row_count;
  return n > 0;
end $$;
revoke all on function public.email_unsubscribe(uuid) from public;
grant execute on function public.email_unsubscribe(uuid) to anon, authenticated;

-- Quem recebe hoje. Só a função email-lifecycle (service_role) chama.
create or replace function public.email_lifecycle_batch(max_each int default 200) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  unconfirmed jsonb;
  inactive jsonb;
begin
  -- garante o token de descadastro de quem pode receber o "volta pro mar"
  insert into public.email_prefs (user_id)
  select u.id from auth.users u
  where u.email_confirmed_at is not null and u.deleted_at is null
  on conflict do nothing;

  select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'email', x.email)), '[]'::jsonb) into unconfirmed
  from (
    select u.id, u.email from auth.users u
    left join public.email_prefs ep on ep.user_id = u.id
    where u.email_confirmed_at is null and u.deleted_at is null and u.email is not null
      and u.created_at < now() - interval '20 hours'
      and u.created_at > now() - interval '8 days'
      and ep.opted_out_at is null
      and (select count(*) from public.email_log l where l.user_id = u.id and l.kind = 'confirm_reminder') < 2
      and not exists (select 1 from public.email_log l where l.user_id = u.id and l.kind = 'confirm_reminder' and l.sent_at > now() - interval '60 hours')
    order by u.created_at
    limit max_each
  ) x;

  select coalesce(jsonb_agg(jsonb_build_object(
    'id', x.id, 'email', x.email, 'name', x.name, 'token', x.token, 'lastSeenAt', x.seen, 'spots', x.spots)), '[]'::jsonb) into inactive
  from (
    select u.id, u.email, p.display_name as name, ep.unsubscribe_token as token,
      coalesce(s.last_seen_at, u.last_sign_in_at, u.created_at) as seen,
      coalesce((select jsonb_agg(f.spot_id order by f.created_at) from (
        select spot_id, created_at from public.favorite_spots where user_id = u.id order by created_at limit 3) f), '[]'::jsonb) as spots
    from auth.users u
    join public.profiles p on p.id = u.id
    join public.email_prefs ep on ep.user_id = u.id
    left join public.user_last_seen s on s.user_id = u.id
    where u.email_confirmed_at is not null and u.deleted_at is null and u.email is not null
      and ep.opted_out_at is null
      and coalesce(s.last_seen_at, u.last_sign_in_at, u.created_at) < now() - interval '30 days'
      and (select count(*) from public.email_log l where l.user_id = u.id and l.kind = 'comeback') < 3
      and not exists (select 1 from public.email_log l where l.user_id = u.id and l.kind = 'comeback' and l.sent_at > now() - interval '45 days')
    order by coalesce(s.last_seen_at, u.last_sign_in_at, u.created_at)
    limit max_each
  ) x;

  return jsonb_build_object('unconfirmed', unconfirmed, 'inactive', inactive);
end $$;

create or replace function public.email_log_sent(target uuid, what text) returns void
language sql volatile security definer set search_path = '' as $$
  insert into public.email_log (user_id, kind) values (target, what);
$$;

revoke all on function public.email_lifecycle_batch(int) from public, anon, authenticated;
revoke all on function public.email_log_sent(uuid, text) from public, anon, authenticated;
grant execute on function public.email_lifecycle_batch(int) to service_role;
grant execute on function public.email_log_sent(uuid, text) to service_role;

-- Números para o administrador: quantos não confirmaram e quantos sumiram.
create or replace function public.admin_email_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Acesso negado.' using errcode = '42501'; end if;
  return jsonb_build_object(
    'unconfirmed', (select count(*) from auth.users where email_confirmed_at is null and deleted_at is null),
    'inactive30d', (select count(*) from auth.users u left join public.user_last_seen s on s.user_id = u.id
                    where u.email_confirmed_at is not null and u.deleted_at is null
                      and coalesce(s.last_seen_at, u.last_sign_in_at, u.created_at) < now() - interval '30 days'),
    'optedOut', (select count(*) from public.email_prefs where opted_out_at is not null),
    'remindersSent30d', (select count(*) from public.email_log where kind = 'confirm_reminder' and sent_at > now() - interval '30 days'),
    'comebacksSent30d', (select count(*) from public.email_log where kind = 'comeback' and sent_at > now() - interval '30 days')
  );
end $$;
revoke all on function public.admin_email_stats() from public, anon;
grant execute on function public.admin_email_stats() to authenticated;

-- Agendamento (mesmo modelo da previsão diária: URL no Vault e o cron_secret que já existe).
create or replace function public.run_email_lifecycle() returns bigint
language plpgsql security definer set search_path = public, vault, net as $$
declare
  u text;
  s text;
  req bigint;
begin
  select decrypted_secret into u from vault.decrypted_secrets where name = 'email_lifecycle_url' limit 1;
  select decrypted_secret into s from vault.decrypted_secrets where name = 'cron_secret' limit 1;
  if u is null or s is null then
    raise notice 'run_email_lifecycle: email_lifecycle_url / cron_secret ausentes no Vault';
    return null;
  end if;
  select net.http_post(
    url := u,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', s),
    body := '{}'::jsonb,
    timeout_milliseconds := 120000
  ) into req;
  return req;
end $$;
revoke all on function public.run_email_lifecycle() from public, anon, authenticated;

-- 13:07 UTC = 10:07 em Brasília
select cron.unschedule(jobid) from cron.job where jobname = 'olhaonda-emails';
select cron.schedule('olhaonda-emails', '7 13 * * *', $$select public.run_email_lifecycle()$$);
