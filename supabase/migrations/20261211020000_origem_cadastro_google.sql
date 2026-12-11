-- Origem do cadastro (UTMs) também para quem cria a conta pelo Google.
--
-- No cadastro por e-mail as UTMs vão nos metadados e o gatilho record_signup_attribution grava.
-- Pelo Google (OAuth) não há metadados nossos: o site chama esta função logo na volta, já logado.
-- Só grava para a própria pessoa, só na primeira hora da conta e uma vez (não sobrescreve).

create function public.record_my_signup_attribution(meta jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  v text[] := array[]::text[];
  k text;
  one text;
  seen timestamptz;
begin
  if uid is null then return; end if;
  if not exists (select 1 from auth.users where id = uid and created_at > now() - interval '1 hour') then return; end if;
  meta := coalesce(meta, '{}'::jsonb);

  foreach k in array array['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] loop
    one := nullif(btrim(left(meta ->> k, 100)), '');
    if position('@' in one) > 0 then one := null; end if;
    v := array_append(v, one);
  end loop;
  if coalesce(v[1], v[2], v[3], v[4], v[5]) is null then return; end if;

  begin
    seen := (meta ->> 'utm_first_seen_at')::timestamptz;
    if seen > now() + interval '1 day' or seen < timestamptz '2026-01-01' then seen := null; end if;
  exception when others then
    seen := null;
  end;

  insert into public.signup_attribution (user_id, utm_source, utm_medium, utm_campaign, utm_content, utm_term, first_seen_at)
  values (uid, v[1], v[2], v[3], v[4], v[5], seen)
  on conflict (user_id) do nothing;
end $$;
revoke execute on function public.record_my_signup_attribution(jsonb) from public, anon;
grant execute on function public.record_my_signup_attribution(jsonb) to authenticated;
