-- Reforço de segurança: limites contra abuso nas partes do banco que aceitam chamadas sem login.
--
-- 1. Medidor de acessos (track_view): qualquer visitante pode chamar, então um robô poderia gravar milhões de linhas
--    e encher o banco (e bagunçar o painel). Agora cada visitante (o código diário de IP + navegador) grava no máximo
--    60 páginas a cada 10 minutos, e o site inteiro no máximo 3.000 páginas por minuto. O que passar disso é ignorado
--    em silêncio (a pessoa navegando não percebe nada).
-- 2. Funções de gatilho com "security definer" não podem ser chamadas pela API: tira a permissão de execução de
--    anon e authenticated por garantia (o Supabase dá essa permissão por padrão a toda função nova).

---------------------------------------------------------------------------
-- 1. Limite do medidor de acessos
---------------------------------------------------------------------------
create index if not exists page_views_visitor_created_idx on public.page_views (visitor, created_at desc);

create or replace function public.page_views_rate_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.page_views
      where visitor = new.visitor and created_at > now() - interval '10 minutes') >= 60 then
    return null;
  end if;
  if (select count(*) from public.page_views
      where env = new.env and created_at > now() - interval '1 minute') >= 3000 then
    return null;
  end if;
  return new;
end $$;

drop trigger if exists page_views_rate_limit on public.page_views;
create trigger page_views_rate_limit before insert on public.page_views
  for each row execute function public.page_views_rate_limit();

---------------------------------------------------------------------------
-- 2. Funções de gatilho fora da API
---------------------------------------------------------------------------
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as sig
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prorettype = 'trigger'::regtype
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
  end loop;
end $$;
