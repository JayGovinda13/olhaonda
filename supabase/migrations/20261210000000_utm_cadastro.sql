-- Origem do cadastro (UTMs da primeira visita), para saber quantos cadastros cada campanha trouxe.
--
-- Tabela separada, e não colunas em public.profiles: o perfil é lido por qualquer membro
-- (política "perfil: o próprio ou de membro"), e a origem de uma pessoa não é da conta das outras.
-- Aqui há RLS sem nenhuma política e sem permissão para anon/authenticated: o site só grava pelo gatilho
-- abaixo; a leitura é pelo painel do Supabase (SQL) ou pela própria pessoa em "Baixar meus dados".

create table public.signup_attribution (
  user_id uuid primary key references auth.users (id) on delete cascade,
  utm_source text check (char_length(utm_source) <= 100),
  utm_medium text check (char_length(utm_medium) <= 100),
  utm_campaign text check (char_length(utm_campaign) <= 100),
  utm_content text check (char_length(utm_content) <= 100),
  utm_term text check (char_length(utm_term) <= 100),
  first_seen_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.signup_attribution enable row level security;
revoke all on public.signup_attribution from anon, authenticated;

-- Os valores vêm do navegador (raw_user_meta_data): são cortados, nunca aceitam e-mail
-- e um erro aqui jamais impede o cadastro.
create function public.record_signup_attribution() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v text[] := array[]::text[];
  k text;
  one text;
  seen timestamptz;
begin
  foreach k in array array['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] loop
    one := nullif(btrim(left(meta ->> k, 100)), '');
    if position('@' in one) > 0 then one := null; end if;
    v := array_append(v, one);
  end loop;
  if coalesce(v[1], v[2], v[3], v[4], v[5]) is null then return new; end if;

  begin
    seen := (meta ->> 'utm_first_seen_at')::timestamptz;
    if seen > now() + interval '1 day' or seen < timestamptz '2026-01-01' then seen := null; end if;
  exception when others then
    seen := null;
  end;

  insert into public.signup_attribution (user_id, utm_source, utm_medium, utm_campaign, utm_content, utm_term, first_seen_at)
  values (new.id, v[1], v[2], v[3], v[4], v[5], seen);
  return new;
exception when others then
  raise warning 'record_signup_attribution: %', sqlerrm;
  return new;
end $$;
revoke execute on function public.record_signup_attribution() from public, anon, authenticated;

create trigger record_signup_attribution after insert on auth.users
  for each row execute function public.record_signup_attribution();

-- LGPD: "Baixar meus dados" passa a trazer a origem do cadastro (a exclusão da conta já apaga, pelo cascade).
create or replace function public.export_my_data() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Entre na sua conta para continuar.' using errcode = '42501'; end if;
  return jsonb_build_object(
    'geradoEm', now(),
    'conta', (select jsonb_build_object('email', u.email, 'criadaEm', u.created_at) from auth.users u where u.id = me),
    'perfil', (select to_jsonb(p) - 'approved_by' from public.profiles p where p.id = me),
    'origemDoCadastro', (select to_jsonb(a) - 'user_id' from public.signup_attribution a where a.user_id = me),
    'picosFavoritos', coalesce((select jsonb_agg(to_jsonb(f)) from public.favorite_spots f where f.user_id = me), '[]'::jsonb),
    'avisosRecebidos', coalesce((select jsonb_agg(to_jsonb(n) - 'user_id') from public.notifications n where n.user_id = me), '[]'::jsonb),
    'topicosNoForum', coalesce((select jsonb_agg(to_jsonb(t)) from public.forum_threads t where t.author_id = me), '[]'::jsonb),
    'respostasNoForum', coalesce((select jsonb_agg(to_jsonb(r)) from public.forum_posts r where r.author_id = me), '[]'::jsonb),
    'avisosNoNavegador', (select count(*) from public.push_subscriptions where user_id = me),
    'whatsapp', (select jsonb_build_object('numero', w.phone, 'aceiteEm', w.consented_at, 'ativo', w.enabled) from public.whatsapp_contacts w where w.user_id = me)
  );
end $$;
