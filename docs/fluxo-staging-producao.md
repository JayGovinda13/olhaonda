# Do staging para a produção

Toda mudança passa por `staging.olhaonda.com`, com banco próprio, antes de chegar a `olhaonda.com`.

## O caminho de uma mudança

1. **Branch de trabalho** a partir da `staging` (`git switch staging && git pull && git switch -c minha-mudanca`).
2. **Pull request para `staging`.** O CI roda tipos, lint, testes e os dois builds. A Cloudflare publica uma prévia.
3. **Mesclar na `staging`.** Isso publica `staging.olhaonda.com` e aplica migrações e funções no **Supabase de
   staging** (nunca no banco real).
4. **Testar no staging** com a lista abaixo. Problema encontrado: nova branch, volta ao passo 2.
5. **Promover:** pull request de `staging` para `main`, com a lista marcada. O check "Promoção vem do staging"
   recusa qualquer PR para `main` que não venha da `staging`.
6. **Mesclar na `main`.** A Cloudflare publica `olhaonda.com`. Se houver mudança em `supabase/`, o deploy do banco
   real espera a aprovação no environment `production` do GitHub. Aprove só depois de ver o staging funcionando.
7. **Conferir em produção** a página mexida e o cadastro/entrada.

## Lista de teste no staging

- [ ] A página ou função mudada funciona no celular e no computador.
- [ ] Entrar, sair e cadastrar (com um e-mail de teste) continuam funcionando.
- [ ] Previsão de um pico abre com dados de hoje.
- [ ] Fórum: abrir a lista, um tópico e responder (se a mudança mexe no fórum ou no login).
- [ ] Migração nova (pasta `supabase/migrations`): rodou no staging sem erro (aba Actions > Supabase deploy) e
      os dados antigos continuam aparecendo.
- [ ] Nenhum erro vermelho no console do navegador nas páginas mexidas.

## Correção urgente (hotfix)

Quando a produção está quebrada e não dá para esperar o staging: branch `hotfix/...` a partir da `main`,
PR para `main` com o rótulo `hotfix` (o check aceita), e logo depois mesclar a `main` de volta na `staging`
para os dois não se separarem.

## Proteções que já ficam no repositório

- `.github/workflows/promocao.yml`: PR para `main` só da `staging` (ou com o rótulo `hotfix`).
- `.github/workflows/supabase-deploy.yml`: o deploy da `staging` para se o projeto Supabase for o mesmo da
  produção (compara com a variável `PRODUCTION_SUPABASE_REF`), e o da `main` para se for diferente.
- `.github/pull_request_template.md`: a lista de teste aparece em todo PR.

## Configuração única (nos painéis)

Estes passos são feitos uma vez, por quem tem acesso aos painéis.

1. **Supabase:** criar o projeto `olhaonda-staging` (mesma região da produção). Em Authentication > URL
   Configuration: Site URL `https://staging.olhaonda.com` e, em Redirect URLs, `https://staging.olhaonda.com/**`
   e `https://*.olhaonda.pages.dev/**`. Copiar o *Project ref*, a *anon key* (Settings > API) e definir a senha
   do banco.
2. **GitHub, environment `staging`** (Settings > Environments > staging): segredos `SUPABASE_ACCESS_TOKEN`,
   `SUPABASE_PROJECT_REF` (o do staging), `SUPABASE_DB_PASSWORD` e `CRON_SECRET` (um valor novo, diferente da
   produção); variáveis `SITE_URL=https://staging.olhaonda.com` e `SPOT_SCOPE=all`.
3. **GitHub, variável do repositório** (Settings > Secrets and variables > Actions > Variables):
   `PRODUCTION_SUPABASE_REF` = o ref do projeto de produção (aparece no endereço público do Supabase).
4. **Cloudflare Pages** (projeto do site > Settings > Variables, ambiente *Preview*): `VITE_SUPABASE_URL` e
   `VITE_SUPABASE_ANON_KEY` do projeto de staging. Refazer o último deploy da `staging`.
5. **Atualizar a `staging`** com a `main` e fazer um push: o deploy cria as tabelas no banco de staging.
6. **GitHub, proteção da `main`** (Settings > Branches > Add rule, ou Rulesets): exigir pull request e os checks
   `check` (CI) e `Promoção vem do staging`. Opcional: mesma regra na `staging`, só com `check`.
7. **Agendador do Supabase de staging:** a rodada diária (pg_cron) vem da migração; no staging ela usa o
   `CRON_SECRET` guardado no Vault do projeto de staging (ver `docs/producao-fechada.md`).
