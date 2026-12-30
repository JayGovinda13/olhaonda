// Rodada diária de e-mails (chamada pelo pg_cron com o cabeçalho x-cron-secret; regras na migration 20261219000000):
//  1. quem não confirmou o e-mail recebe o link de confirmação de novo (o e-mail "Confirm signup" do Supabase Auth)
//  2. quem sumiu há 30 dias recebe o "volta pro mar" com os seus picos e o resumo do dia (pelo Resend)
// Só envia com EMAIL_LIFECYCLE_ENABLED=true. Sem isso (ou com ?dry=1) devolve só quantos receberiam.
import { admin, json, safeEqual } from '../_shared/util.ts'
import { comebackEmail, type ComebackSpot } from '../_shared/core/emails.ts'
import { fetchForecastRaw } from '../_shared/core/openMeteo.ts'
import { ALL_SPOTS } from '../_shared/core/spots.ts'
import { dailySummary } from '../_shared/core/summary.ts'
import { localNow } from '../_shared/core/time.ts'

const SITE = (Deno.env.get('SITE_URL') ?? 'https://olhaonda.com').replace(/\/$/, '')
const FUNCTIONS_URL = `${(Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '')}/functions/v1`

type Unconfirmed = { id: string; email: string }
type Inactive = { id: string; email: string; name: string | null; token: string; spots: string[] }

async function sendResend(to: string, mail: { subject: string; html: string; text: string }, unsubscribe: string) {
  const key = Deno.env.get('RESEND_API_KEY')
  const from = Deno.env.get('EMAIL_FROM')
  if (!key || !from) throw new Error('RESEND_API_KEY / EMAIL_FROM não configurados')
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      headers: { 'List-Unsubscribe': `<${unsubscribe}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    }),
  })
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 200)}`)
}

Deno.serve(async (req) => {
  const given = req.headers.get('x-cron-secret') ?? ''
  const sb = admin()
  let authorized = safeEqual(given, Deno.env.get('CRON_SECRET') ?? '')
  if (!authorized && given) {
    const { data } = await sb.rpc('cron_secret_matches', { candidate: given })
    authorized = data === true
  }
  if (!authorized) return json({ error: 'forbidden' }, 403)

  const dry = Deno.env.get('EMAIL_LIFECYCLE_ENABLED') !== 'true' || new URL(req.url).searchParams.get('dry') === '1'
  const { data, error } = await sb.rpc('email_lifecycle_batch', { max_each: 200 })
  if (error) return json({ error: error.message }, 500)
  const unconfirmed = (data?.unconfirmed ?? []) as Unconfirmed[]
  const inactive = (data?.inactive ?? []) as Inactive[]
  if (dry) return json({ dry: true, unconfirmed: unconfirmed.length, inactive: inactive.length })

  const out = { reminders: 0, comebacks: 0, failed: 0, errors: [] as string[] }
  const fail = (e: unknown) => {
    out.failed++
    if (out.errors.length < 5) out.errors.push(e instanceof Error ? e.message : String(e))
  }

  // 1. lembrete de confirmação (o Supabase limita: um por e-mail a cada 60 s; aqui é um por pessoa por rodada)
  for (const u of unconfirmed) {
    try {
      const { error: e } = await sb.auth.resend({ type: 'signup', email: u.email, options: { emailRedirectTo: `${SITE}/` } })
      if (e) throw e
      await sb.rpc('email_log_sent', { target: u.id, what: 'confirm_reminder' })
      out.reminders++
    } catch (e) {
      fail(e)
    }
  }

  // 2. "volta pro mar": resumo do dia do primeiro pico favorito (uma consulta de previsão por pico)
  const today = localNow().date
  const summaries = new Map<string, ComebackSpot['summary']>()
  const summaryOf = async (spotId: string) => {
    if (summaries.has(spotId)) return summaries.get(spotId)
    const spot = ALL_SPOTS.find((s) => s.id === spotId)
    let s: ComebackSpot['summary'] = null
    if (spot) {
      const f = await fetchForecastRaw(spot.lat, spot.lon, { apiKey: Deno.env.get('OPEN_METEO_API_KEY') || undefined }).catch(() => null)
      s = f ? dailySummary(spot, f, today) : null
    }
    summaries.set(spotId, s)
    return s
  }

  for (const u of inactive) {
    try {
      const spots: ComebackSpot[] = []
      for (const [i, id] of u.spots.entries()) {
        const spot = ALL_SPOTS.find((s) => s.id === id)
        if (!spot) continue
        spots.push({ name: spot.name, url: `${SITE}/pico/${id}`, summary: i === 0 ? await summaryOf(id) : null })
      }
      const page = `${SITE}/descadastrar?t=${u.token}`
      const oneClick = `${FUNCTIONS_URL}/email-unsubscribe?t=${u.token}`
      await sendResend(u.email, comebackEmail({ name: u.name, spots, site: SITE, unsubscribeUrl: page }), oneClick)
      await sb.rpc('email_log_sent', { target: u.id, what: 'comeback' })
      out.comebacks++
    } catch (e) {
      fail(e)
    }
  }

  return json(out)
})
