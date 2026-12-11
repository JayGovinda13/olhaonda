/**
 * Resumo diário da previsão de um pico, publicado pelo OlhaOnda no fórum do pico.
 * Mesmo cálculo da página de previsão (altura na arrebentação, vento terral/maral, maré, lua).
 * Texto factual: tamanho, vento e maré, sem juízo de valor sobre as ondas. Abre com o dia numa frase,
 * depois os detalhes em listas curtas (Markdown do fórum), com direções por extenso.
 */
import { surfEstimate } from './breaking.ts'
import { moonInfo } from './moon.ts'
import type { Forecast, HourPoint } from './openMeteo.ts'
import type { Spot } from './spots.ts'
import { dayLabel, weatherLabel, WIND_LABEL, windKind, type WindKind } from './surf.ts'
import { extremes, m1, tidePortFor } from './tidePorts.ts'

const f1 = (v: number) => v.toFixed(1).replace('.', ',')
const hourOf = (iso: string) => Number(iso.slice(11, 13))

function mode<T>(xs: T[]): T | null {
  const c = new Map<T, number>()
  xs.forEach((x) => c.set(x, (c.get(x) ?? 0) + 1))
  let best: T | null = null
  let n = 0
  c.forEach((v, k) => {
    if (v > n) {
      n = v
      best = k
    }
  })
  return best
}

/** média de direções (vetorial) */
function meanDir(ds: number[]) {
  if (!ds.length) return null
  const x = ds.reduce((s, d) => s + Math.cos((d * Math.PI) / 180), 0)
  const y = ds.reduce((s, d) => s + Math.sin((d * Math.PI) / 180), 0)
  return (((Math.atan2(y, x) * 180) / Math.PI) + 360) % 360
}

type Part = { label: string; lo: number; hi: number; wind: WindKind | null; windKmh: number; windDir: number | null }

function part(spot: Spot, hs: HourPoint[], label: string): Part | null {
  const est = hs.map((h) => surfEstimate(spot, h)).filter((e) => e != null)
  if (!est.length) return null
  const kinds = hs.map((h) => windKind(spot, h.windDirection, h.windSpeed))
  const speeds = hs.map((h) => h.windSpeed ?? 0)
  return {
    label,
    lo: Math.min(...est.map((e) => e!.lo)),
    hi: Math.max(...est.map((e) => e!.hi)),
    wind: mode(kinds),
    windKmh: speeds.reduce((a, b) => a + b, 0) / speeds.length,
    windDir: meanDir(hs.map((h) => h.windDirection).filter((d): d is number => d != null)),
  }
}

export type DailySummary = { date: string; title: string; body: string }

export function dailySummary(spot: Spot, forecast: Forecast, date: string): DailySummary | null {
  const day = forecast.hours.filter((h) => h.time.startsWith(date))
  if (!day.length) return null
  const morning = part(spot, day.filter((h) => hourOf(h.time) >= 5 && hourOf(h.time) <= 11), 'Manhã')
  const afternoon = part(spot, day.filter((h) => hourOf(h.time) >= 12 && hourOf(h.time) <= 18), 'Tarde')
  const parts = [morning, afternoon].filter((p): p is Part => p != null)
  if (!parts.length) return null
  const { wd, dm } = dayLabel(date)

  // swell dominante às 9h (ou a primeira hora com luz)
  const ref = day.find((h) => hourOf(h.time) === 9) ?? day[0]

  const port = tidePortFor(spot)
  const tideHours = day.map((h) => ({ ...h, seaLevel: h.seaLevel == null ? null : h.seaLevel + port.z0 }))
  const ext = extremes(tideHours)
  const moon = moonInfo(new Date(`${date}T12:00:00-03:00`))
  const sun = forecast.sun.find((s) => s.date === date)

  const lo = Math.min(...parts.map((p) => p.lo))
  const hi = Math.max(...parts.map((p) => p.hi))
  const swellFrom = ref.swellDirection != null ? dirName(ref.swellDirection) : null
  const swellPeriod = Math.round(ref.swellPeakPeriod ?? ref.swellPeriod ?? 0)

  // abertura: o dia numa frase (tamanho, vento por período, swell)
  const windText = windSentence(parts)
  let intro = `Ondas de ${range(lo, hi)}${windText ? `, com ${windText}` : ''}.`
  if (swellFrom) intro += ` Swell de ${swellFrom}${swellPeriod ? ` com ${swellPeriod} s de período` : ''}.`

  const lines: string[] = [intro, '']
  lines.push('**Ondas na arrebentação** (da onda comum às séries)')
  parts.forEach((p) => lines.push(`- ${p.label}: ${range(p.lo, p.hi)}`))

  if (ref.swellHeight != null) {
    lines.push('', '**Swell**')
    lines.push(`- Principal: ${f1(ref.swellHeight)} m, ${swellPeriod} s, de ${swellFrom ?? '—'}${dirParen(ref.swellDirection)}`)
    if (ref.swell2Height != null && ref.swell2Height >= 0.3)
      lines.push(
        `- Secundário: ${f1(ref.swell2Height)} m, ${Math.round(ref.swell2Period ?? 0)} s, de ${ref.swell2Direction != null ? dirName(ref.swell2Direction) : '—'}${dirParen(ref.swell2Direction)}`,
      )
  }

  lines.push('', '**Vento**')
  parts.forEach((p) => lines.push(`- ${p.label}: ${windLine(p)}`))

  lines.push('', `**Maré**${ext.length ? `, ${port.name}` : ''}`)
  if (ext.length) {
    const list = ext.map((e) => `${e.kind} ${e.time.slice(11, 16)} (${m1(e.level)})`).join(', ')
    lines.push(`- ${list.charAt(0).toUpperCase()}${list.slice(1)}`)
  }
  {
    const tideNote = moon.tideKind === 'sizígia' ? ', maré de sizígia (marés maiores)' : moon.tideKind === 'quadratura' ? ', maré de quadratura (marés menores)' : ''
    lines.push(`- Lua ${moon.name.toLowerCase()}${tideNote}`)
  }

  const weather: string[] = []
  if (sun) {
    const temp = sun.tMin == null || sun.tMax == null ? '' : `, ${Math.round(sun.tMin)} a ${Math.round(sun.tMax)}°C`
    weather.push(`${weatherLabel(sun.weatherCode).toLowerCase()}${temp}, ${sun.rainChance ?? 0}% de chance de chuva.`)
    weather.push(`Sol das ${sun.sunrise.slice(11, 16)} às ${sun.sunset.slice(11, 16)}.`)
  }
  if (ref.waterTemp != null) weather.push(`Água a ${Math.round(ref.waterTemp)}°C.`)
  if (weather.length) lines.push('', `**Tempo:** ${weather.join(' ')}`)

  if (day.every((h) => h.longRange)) lines.push('', '*Previsão de longo prazo: é uma tendência e pode mudar bastante.*')
  lines.push('', 'Como está o mar aí? Conte nas respostas: isso ajuda a calibrar a previsão.')

  const mWind = morning ? (morning.wind === 'calmo' || morning.wind == null ? 'pouco vento' : WIND_LABEL[morning.wind].toLowerCase()) : ''
  const title = `Previsão ${wd} ${dm}: ${range(lo, hi)}${mWind ? `, ${mWind} de manhã` : ''}${swellFrom ? `, swell de ${swellFrom}` : ''}`
  return { date, title: title.slice(0, 140), body: lines.join('\n') }
}

/** "1,0 a 1,7 m" (ou "1,2 m" quando as duas pontas coincidem) */
function range(lo: number, hi: number) {
  return f1(lo) === f1(hi) ? `${f1(lo)} m` : `${f1(lo)} a ${f1(hi)} m`
}

const DIR_NAMES = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste']

/** direção por extenso, em 8 pontos: "sul", "sudeste"... */
export function dirName(deg: number) {
  return DIR_NAMES[Math.round((((deg % 360) + 360) % 360) / 45) % 8]
}

const dirParen = (deg: number | null | undefined) => (deg == null ? '' : ` (${Math.round(((deg % 360) + 360) % 360)}°)`)

/** força do vento em palavras, sem julgar as ondas */
function strength(kmh: number) {
  return kmh < 12 ? 'fraco' : kmh < 20 ? 'moderado' : 'forte'
}

/** "maral lateral fraco" / "pouco vento" */
function windPhrase(p: Part) {
  if (p.wind == null || p.wind === 'calmo') return 'pouco vento'
  return `vento ${WIND_LABEL[p.wind].toLowerCase()} ${strength(p.windKmh)}`
}

/** linha da lista de vento: "maral lateral fraco, 9 km/h de leste" */
function windLine(p: Part) {
  const kmh = Math.round(p.windKmh)
  const from = p.windDir != null ? ` de ${dirName(p.windDir)}` : ''
  if (p.wind == null || p.wind === 'calmo') return `pouco vento, ${kmh} km/h${from}`
  return `${WIND_LABEL[p.wind].toLowerCase()} ${strength(p.windKmh)}, ${kmh} km/h${from}`
}

/** "pouco vento de manhã e vento maral fraco à tarde" / "vento terral fraco o dia todo" */
function windSentence(parts: Part[]) {
  const when = (p: Part) => (p.label === 'Manhã' ? 'de manhã' : 'à tarde')
  const phrases = parts.map(windPhrase)
  if (parts.length === 2 && phrases[0] === phrases[1]) return `${phrases[0]} o dia todo`
  return parts.map((p, i) => `${phrases[i]} ${when(p)}`).join(' e ')
}
