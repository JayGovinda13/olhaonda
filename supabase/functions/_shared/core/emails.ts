// Texto do e-mail "volta pro mar" (quem não abre o site há 30 dias). Puro: sem rede, testado em tests/emails.test.ts.

export type ComebackSpot = { name: string; url: string; summary?: { title: string; body: string } | null }

export type ComebackInput = {
  name: string | null
  spots: ComebackSpot[]
  site: string
  unsubscribeUrl: string
}

export type Email = { subject: string; html: string; text: string }

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const firstName = (name: string | null) => (name ?? '').trim().split(/\s+/)[0] || ''

export function comebackEmail({ name, spots, site, unsubscribeUrl }: ComebackInput): Email {
  const who = firstName(name)
  const hello = who ? `Fala, ${who}!` : 'Fala!'
  const main = spots[0]
  const subject = main ? `Como está ${main.name} hoje? 🌊` : 'O mar mudou desde a sua última visita 🌊'
  const cta = main ? main.url : site

  const intro = main
    ? `Faz um tempo que você não passa no OlhaOnda. Enquanto isso, o mar não parou: olha como está ${main.name} hoje.`
    : 'Faz um tempo que você não passa no OlhaOnda. Escolha seus picos favoritos e a gente avisa quando a previsão bater com o mar que você gosta.'

  const summaryText = main?.summary ? `\n\n${main.summary.title}\n${main.summary.body}` : ''
  const others = spots.slice(1)
  const othersText = others.length ? `\n\nSeus outros picos:\n${others.map((s) => `• ${s.name}: ${s.url}`).join('\n')}` : ''

  const text = `${hello}

${intro}${summaryText}

Ver a previsão: ${cta}${othersText}

Novidades desde a sua última visita: o guia de surf tem artigos novos e cada pico tem fórum com o resumo do dia.

Boas ondas!
Equipe OlhaOnda

Não quer mais receber estes e-mails? ${unsubscribeUrl}`

  const summaryHtml = main?.summary
    ? `<div style="background:#E6F4EC;border-radius:14px;padding:16px 18px;margin:18px 0">
        <div style="font-weight:800;margin-bottom:6px">${esc(main.summary.title)}</div>
        <div style="white-space:pre-line;line-height:1.5">${esc(main.summary.body)}</div>
      </div>`
    : ''
  const othersHtml = others.length
    ? `<p style="margin:22px 0 6px;font-weight:700">Seus outros picos</p>
       <ul style="margin:0;padding-left:20px;line-height:1.7">${others.map((s) => `<li><a href="${esc(s.url)}" style="color:#4B1D5A">${esc(s.name)}</a></li>`).join('')}</ul>`
    : ''

  const html = `<!doctype html>
<html lang="pt-BR"><body style="margin:0;background:#F5E6D3;font-family:Manrope,Arial,sans-serif;color:#4B1D5A">
  <div style="max-width:560px;margin:0 auto;padding:28px 20px">
    <div style="font-size:22px;font-weight:800;color:#4B1D5A;margin-bottom:18px">OlhaOnda</div>
    <div style="background:#fff;border-radius:20px;padding:26px 24px;box-shadow:0 2px 10px rgba(40,20,100,.06)">
      <p style="font-size:18px;font-weight:800;margin:0 0 12px">${esc(hello)}</p>
      <p style="line-height:1.6;margin:0">${esc(intro)}</p>
      ${summaryHtml}
      <p style="margin:22px 0 4px"><a href="${esc(cta)}" style="display:inline-block;background:#2FAE7B;color:#fff;text-decoration:none;font-weight:800;padding:12px 22px;border-radius:12px">Ver a previsão</a></p>
      ${othersHtml}
      <p style="line-height:1.6;margin:22px 0 0;opacity:.8">Novidades desde a sua última visita: o guia de surf tem artigos novos e cada pico tem fórum com o resumo do dia.</p>
      <p style="margin:18px 0 0">Boas ondas!<br>Equipe OlhaOnda</p>
    </div>
    <p style="font-size:12px;opacity:.6;text-align:center;margin-top:18px;line-height:1.5">
      Você recebe este e-mail porque tem conta no OlhaOnda.<br>
      <a href="${esc(unsubscribeUrl)}" style="color:inherit">Não quero mais receber estes e-mails</a>
    </p>
  </div>
</body></html>`

  return { subject, html, text }
}
