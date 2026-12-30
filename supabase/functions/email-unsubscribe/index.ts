// Descadastro de um clique (cabeçalho List-Unsubscribe do Gmail e do Outlook): POST ?t=<token>.
// Quem abre no navegador (GET) vai para a página /descadastrar do site, que confirma na tela.
import { admin } from '../_shared/util.ts'

const SITE = (Deno.env.get('SITE_URL') ?? 'https://olhaonda.com').replace(/\/$/, '')
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

Deno.serve(async (req) => {
  const t = new URL(req.url).searchParams.get('t') ?? ''
  if (req.method === 'GET') return Response.redirect(`${SITE}/descadastrar?t=${encodeURIComponent(t)}`, 302)
  if (req.method !== 'POST') return new Response('método não aceito', { status: 405 })
  if (!UUID.test(t)) return new Response('link inválido', { status: 400 })
  const { error } = await admin().rpc('email_unsubscribe', { token: t })
  return new Response(error ? 'erro' : 'ok', { status: error ? 500 : 200 })
})
