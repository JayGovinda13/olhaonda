# Meta Pixel e origem dos cadastros (UTMs)

## Ligar

1. **OBRIGATÓRIO, antes de preencher `VITE_META_PIXEL_ID`:** no Gerenciador de Eventos, abra o Pixel >
   Configurações e **desligue a "Correspondência avançada automática"**. O `autoConfig=false` do código
   não garante isso. A tela `/cadastro` mostra nome e e-mail, e a política de privacidade diz que não
   enviamos esses dados.
2. Cadastre `VITE_META_PIXEL_ID` (só o número) no ambiente de produção da hospedagem e **faça um novo build**
   (a variável entra no JavaScript na hora do build).
3. Vazio = desligado: nenhum script e o aviso de cookies continua como antes.

## Eventos

| Evento | Quando | Parâmetros |
|---|---|---|
| `PageView` | carga e cada troca de rota | nenhum |
| `ViewContent` | `/pico/:id` de um pico que existe | `content_ids: [id]`, `content_type: 'pico'` |
| `CompleteRegistration` | cadastro pelo formulário deu certo | nenhum |

Só com cookies **aceitos**. Nunca em `/admin`, `/redefinir-senha` ou endereços com token de login.

## Testar no Gerenciador de Eventos

1. Gerenciador de Eventos > o Pixel > **Testar eventos** > informe `https://olhaonda.com` e abra por ali.
   Desligue bloqueador de anúncios nesse navegador.
2. Antes de aceitar o aviso: nada deve aparecer.
3. Aceite: `PageView`. Troque de página pelo menu: um `PageView` por troca, sem duplicar.
4. Abra um pico: `PageView` e `ViewContent` com o id do pico.
5. Crie uma conta de teste: um `CompleteRegistration`. Depois remova a conta.
6. Recuse os cookies (em uma janela anônima): nada deve aparecer.

## Quantos cadastros cada campanha trouxe

As UTMs da primeira visita ficam no navegador (`olhaonda:utm:v1`) e são gravadas no cadastro em
`public.signup_attribution`. No SQL Editor do Supabase:

```sql
select utm_source, utm_medium, utm_campaign, utm_content, count(*) as cadastros,
       count(*) filter (where u.email_confirmed_at is not null) as confirmados
from public.signup_attribution a join auth.users u on u.id = a.user_id
group by 1, 2, 3, 4 order by cadastros desc;
```

## Limites

- Quem recusa os cookies (ou usa bloqueador) não aparece no Pixel; as UTMs continuam sendo gravadas.
- `CompleteRegistration` conta o cadastro enviado, **antes** da confirmação do e-mail. Quem não confirma
  também conta no Pixel (aceito pelo CTO); a consulta acima separa os `confirmados`.
- Contas criadas pelo Google não passam pelo formulário: na volta do Google, já logado, o site conta o
  `CompleteRegistration` e grava as UTMs pela função `record_my_signup_attribution` (só a própria conta,
  só na primeira hora, uma vez). Vale para quem volta no mesmo navegador em até 10 minutos.
  "Entrar sem senha" não cria conta (`shouldCreateUser: false`).
- Quem tenta se cadastrar com um e-mail já usado vê a mesma tela de confirmação e conta no Pixel (não no banco).
- A origem é por navegador: ver o anúncio no app do Instagram e se cadastrar depois em outro navegador perde a UTM.
