-- Fórum aberto para leitura: qualquer pessoa (sem conta) lê os tópicos e as respostas.
-- Só quem tem conta ativa escreve, responde, denuncia e favorita (as políticas de escrita não mudam).

drop policy if exists "fórum: leitura de membro" on public.forum_threads;
create policy "fórum: leitura pública" on public.forum_threads for select to anon, authenticated using (true);
drop policy if exists "fórum: leitura de membro" on public.forum_posts;
create policy "fórum: leitura pública" on public.forum_posts for select to anon, authenticated using (true);

-- As visões mostram só o nome e o apelido de quem escreveu (o resto do perfil continua restrito aos membros).
drop view if exists public.forum_threads_v;
create view public.forum_threads_v with (security_invoker = false) as
  select t.*, coalesce(p.display_name, 'OlhaOnda') as author_name, p.username as author_username
  from public.forum_threads t left join public.profiles p on p.id = t.author_id;
drop view if exists public.forum_posts_v;
create view public.forum_posts_v with (security_invoker = false) as
  select f.*, p.display_name as author_name, p.username as author_username
  from public.forum_posts f join public.profiles p on p.id = f.author_id;
grant select on public.forum_threads_v, public.forum_posts_v to anon, authenticated;
