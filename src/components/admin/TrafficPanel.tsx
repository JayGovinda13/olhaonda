import { Alert, Box, Chip, Paper, Skeleton, Stack, Tooltip, Typography } from '@mui/material'
import { useEffect, useState, type ReactNode } from 'react'
import { backend, type AdminTraffic, type TrafficEnv, type TrafficRow } from '../../backend'
import { APP_ENV } from '../../config/env'
import { ALL_SPOTS } from '../../data/spots'
import { alpha, brand } from '../../theme'

const PERIODS = [
  [1, 'Hoje'],
  [7, '7 dias'],
  [30, '30 dias'],
  [90, '90 dias'],
  [365, '12 meses'],
] as const

const ENVS: [TrafficEnv, string][] = [
  ['production', 'Produção'],
  ['staging', 'Staging'],
]

const DEVICE: Record<string, string> = { mobile: 'Celular', tablet: 'Tablet', desktop: 'Computador' }

const fmt = (n: number) => n.toLocaleString('pt-BR')
const plural = (n: number, one: string, many: string) => `${fmt(n)} ${n === 1 ? one : many}`
const shortDate = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`

/** Nome legível da origem: buscadores e redes juntam as variações de domínio. */
function sourceLabel(host: string) {
  if (!host) return 'Direto ou link salvo'
  if (/(^|\.)google\./.test(host)) return 'Google'
  if (/(^|\.)bing\.com$/.test(host)) return 'Bing'
  if (/duckduckgo\.com$/.test(host)) return 'DuckDuckGo'
  if (/instagram\.com$/.test(host)) return 'Instagram'
  if (/(^|\.)(facebook\.com|fb\.com|l\.facebook\.com)$/.test(host)) return 'Facebook'
  if (/(whatsapp\.com|wa\.me)$/.test(host)) return 'WhatsApp'
  if (/(t\.co|twitter\.com|x\.com)$/.test(host)) return 'X (Twitter)'
  if (/youtube\.com$/.test(host)) return 'YouTube'
  return host
}

function pageLabel(path: string) {
  if (path === '/') return 'Início'
  const spot = path.match(/^\/pico\/([^/]+)(\/forum)?/)
  if (spot) {
    const s = ALL_SPOTS.find((x) => x.id === spot[1])
    return `${s ? s.name : spot[1]}${spot[2] ? ' · fórum' : ''}`
  }
  return path
}

function spotLabel(id: string) {
  const s = ALL_SPOTS.find((x) => x.id === id)
  return s ? `${s.name} · ${s.city}` : id
}

/** Junta linhas que viram o mesmo nome (ex.: google.com e google.com.br). */
function merge(rows: TrafficRow[], label: (k: string) => string) {
  const m = new Map<string, number>()
  for (const r of rows) m.set(label(r.key), (m.get(label(r.key)) ?? 0) + r.views)
  return [...m].map(([key, views]) => ({ key, views })).sort((a, b) => b.views - a.views)
}

function Delta({ now, before }: { now: number; before: number }) {
  if (!before) return null
  const pct = Math.round(((now - before) / before) * 100)
  const up = pct >= 0
  return (
    <Typography variant="caption" sx={{ fontWeight: 800, color: up ? 'success.main' : 'error.main' }}>
      {up ? '▲' : '▼'} {Math.abs(pct)}% <Box component="span" sx={{ fontWeight: 500, color: 'text.secondary' }}>vs. período anterior</Box>
    </Typography>
  )
}

function Stat({ label, value, help, children }: { label: string; value: string; help: string; children?: ReactNode }) {
  return (
    <Tooltip title={help} placement="top">
      <Paper sx={{ p: 2, flex: '1 1 150px', minWidth: 140 }}>
        <Typography sx={{ fontWeight: 800, fontSize: 28, lineHeight: 1.1 }}>{value}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          {label}
        </Typography>
        {children}
      </Paper>
    </Tooltip>
  )
}

function Card({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <Paper sx={{ p: 2, minWidth: 0 }}>
      <Typography sx={{ fontWeight: 800 }}>{title}</Typography>
      {note && (
        <Typography variant="caption" sx={{ opacity: 0.6, display: 'block' }}>
          {note}
        </Typography>
      )}
      <Box sx={{ mt: 1.25 }}>{children}</Box>
    </Paper>
  )
}

/** Visualizações (barras) e visitantes (linha) por dia, no mesmo eixo. */
function DailyChart({ daily }: { daily: AdminTraffic['daily'] }) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 720
  const H = 200
  const pad = { l: 36, r: 8, t: 10, b: 22 }
  const max = Math.max(1, ...daily.map((d) => d.views))
  // topo do eixo par, para a linha do meio cair num número inteiro
  const unit = Math.max(1, Math.pow(10, Math.floor(Math.log10(max)) - 1))
  const top = Math.ceil(max / (2 * unit)) * 2 * unit
  const x = (i: number) => pad.l + ((i + 0.5) * (W - pad.l - pad.r)) / daily.length
  const y = (v: number) => pad.t + (1 - v / top) * (H - pad.t - pad.b)
  const bw = Math.max(1, ((W - pad.l - pad.r) / daily.length) - 2)
  const labelEvery = Math.ceil(daily.length / 8)
  const line = daily.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d.visitors).toFixed(1)}`).join(' ')
  const h = hover != null ? daily[hover] : null
  return (
    <Box sx={{ position: 'relative' }}>
      <Stack direction="row" spacing={2} sx={{ mb: 0.5, fontSize: 13 }}>
        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
          <Box sx={{ width: 12, height: 12, borderRadius: '3px', bgcolor: alpha(brand.plum, 0.55) }} />
          <span>Visualizações</span>
        </Stack>
        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
          <Box sx={{ width: 14, height: 2, bgcolor: brand.green }} />
          <span>Visitantes</span>
        </Stack>
      </Stack>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Visualizações e visitantes por dia" style={{ display: 'block', overflow: 'visible' }} onMouseLeave={() => setHover(null)}>
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={pad.l} x2={W - pad.r} y1={y(top * f)} y2={y(top * f)} stroke="currentColor" strokeOpacity={0.12} />
            <text x={pad.l - 6} y={y(top * f) + 4} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
              {fmt(Math.round(top * f))}
            </text>
          </g>
        ))}
        {daily.map((d, i) => {
          const bh = Math.max(d.views ? 2 : 0, H - pad.b - y(d.views))
          return (
            <g key={d.date}>
              <rect x={x(i) - bw / 2} y={H - pad.b - bh} width={bw} height={bh} rx={Math.min(4, bw / 2)} fill={alpha(brand.plum, hover === i ? 0.8 : 0.55)} />
              {/* área de toque maior que a barra */}
              <rect x={x(i) - (bw + 2) / 2} y={pad.t} width={bw + 2} height={H - pad.t - pad.b} fill="transparent" onMouseEnter={() => setHover(i)} onClick={() => setHover(i)} />
              {(i % labelEvery === 0 || i === daily.length - 1) && daily.length > 1 && (
                <text x={x(i)} y={H - 6} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
                  {shortDate(d.date)}
                </text>
              )}
            </g>
          )
        })}
        {daily.length > 1 && <path d={line} fill="none" stroke={brand.green} strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />}
        {daily.length <= 1 &&
          daily.map((d, i) => <circle key={d.date} cx={x(i)} cy={y(d.visitors)} r={5} fill={brand.green} />)}
        {h && hover != null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="currentColor" strokeOpacity={0.3} pointerEvents="none" />}
      </svg>
      {h && hover != null && (
        <Paper
          elevation={3}
          sx={{
            position: 'absolute',
            top: 28,
            left: `${(x(hover) / W) * 100}%`,
            transform: x(hover) > W / 2 ? 'translateX(calc(-100% - 8px))' : 'translateX(8px)',
            px: 1.25,
            py: 0.75,
            pointerEvents: 'none',
            fontSize: 13,
            whiteSpace: 'nowrap',
          }}
        >
          <b>{new Date(h.date + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })}</b>
          <br />
          {plural(h.views, 'visualização', 'visualizações')} · {plural(h.visitors, 'visitante', 'visitantes')}
        </Paper>
      )}
    </Box>
  )
}

/** Visualizações por hora do dia. */
function HoursChart({ hours }: { hours: number[] }) {
  const max = Math.max(1, ...hours)
  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 90 }}>
        {hours.map((v, h) => (
          <Tooltip key={h} title={`${String(h).padStart(2, '0')}h: ${plural(v, 'visualização', 'visualizações')}`} placement="top">
            <Box sx={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end' }}>
              <Box sx={{ width: '100%', height: `${Math.max(v ? 3 : 0, (v / max) * 100)}%`, bgcolor: alpha(brand.plum, 0.55), borderRadius: '4px 4px 0 0', '&:hover': { bgcolor: alpha(brand.plum, 0.8) } }} />
            </Box>
          </Tooltip>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
        {['0h', '6h', '12h', '18h', '23h'].map((t) => (
          <Typography key={t} variant="caption" sx={{ opacity: 0.6 }}>
            {t}
          </Typography>
        ))}
      </Box>
    </Box>
  )
}

/** Ranking com barra proporcional atrás do nome. */
function Ranking({ rows, label, empty = 'Sem dados no período.', limit = 10 }: { rows: TrafficRow[]; label?: (k: string) => string; empty?: string; limit?: number }) {
  if (!rows.length) return <Typography variant="body2" sx={{ opacity: 0.6 }}>{empty}</Typography>
  const total = rows.reduce((s, r) => s + r.views, 0)
  const max = rows[0].views || 1
  return (
    <Stack spacing={0.5}>
      {rows.slice(0, limit).map((r) => (
        <Box key={r.key} sx={{ position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
          <Box sx={{ position: 'absolute', inset: 0, width: `${(r.views / max) * 100}%`, bgcolor: alpha(brand.plum, 0.1) }} />
          <Stack direction="row" spacing={1} sx={{ position: 'relative', px: 1, py: 0.5, alignItems: 'baseline' }}>
            <Typography variant="body2" sx={{ flex: 1, fontWeight: 700, minWidth: 0 }} noWrap title={r.key}>
              {label ? label(r.key) : r.key}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>
              {fmt(r.views)}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.6, width: 36, textAlign: 'right' }}>
              {Math.round((r.views / total) * 100)}%
            </Typography>
          </Stack>
        </Box>
      ))}
    </Stack>
  )
}

/** Aba "Acessos" da administração: visitas do site sem cookies, por período. */
export function TrafficPanel() {
  const [days, setDays] = useState<number>(30)
  const [env, setEnv] = useState<TrafficEnv>(APP_ENV === 'staging' ? 'staging' : APP_ENV === 'development' && backend.mode === 'demo' ? 'development' : 'production')
  const key = `${days}|${env}`
  // resultado (ou erro) guardado com o filtro que o pediu: trocar o filtro já mostra "carregando"
  const [result, setResult] = useState<{ key: string; data?: AdminTraffic; error?: string } | null>(null)

  useEffect(() => {
    let alive = true
    backend.admin
      .traffic(days, env)
      .then((d) => alive && setResult({ key: `${days}|${env}`, data: d }))
      .catch((e: unknown) => alive && setResult({ key: `${days}|${env}`, error: e instanceof Error ? e.message : 'Não foi possível carregar os acessos.' }))
    return () => {
      alive = false
    }
  }, [days, env])

  const data = result?.key === key ? (result.data ?? null) : null
  const error = result?.key === key ? (result.error ?? null) : null

  const chip = (on: boolean) => (on ? { bgcolor: brand.plum, color: brand.sand, fontWeight: 800, '&:hover': { bgcolor: brand.plum } } : { fontWeight: 700 })
  const t = data?.totals
  const p = data?.previous

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75, alignItems: 'center' }}>
        {PERIODS.map(([d, label]) => (
          <Chip key={d} label={label} clickable variant={days === d ? 'filled' : 'outlined'} onClick={() => setDays(d)} sx={chip(days === d)} />
        ))}
        <Box sx={{ flex: 1 }} />
        {backend.mode === 'supabase' &&
          ENVS.map(([k, label]) => (
            <Chip key={k} size="small" label={label} clickable variant={env === k ? 'filled' : 'outlined'} onClick={() => setEnv(k)} sx={chip(env === k)} />
          ))}
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      {!data ? (
        !error && <Skeleton variant="rounded" height={320} sx={{ borderRadius: '18px' }} />
      ) : (
        <>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            <Stat label="Visitantes" value={fmt(t!.visitors)} help="Pessoas diferentes por dia, somadas no período (sem cookies, o código de visitante muda todo dia).">
              <Delta now={t!.visitors} before={p!.visitors} />
            </Stat>
            <Stat label="Visualizações" value={fmt(t!.views)} help="Páginas abertas, contando cada troca de tela.">
              <Delta now={t!.views} before={p!.views} />
            </Stat>
            <Stat label="Visitas" value={fmt(t!.visits)} help="Vezes que alguém chegou ao site (abriu de um link, buscador ou digitando o endereço).">
              <Delta now={t!.visits} before={p!.visits} />
            </Stat>
            <Stat label="Páginas por visita" value={t!.visits ? (t!.views / t!.visits).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '–'} help="Média de páginas vistas em cada visita." />
            <Stat label="Agora (30 min)" value={fmt(t!.now)} help="Visitantes nos últimos 30 minutos." />
          </Box>

          <Card
            title={days === 1 ? 'Hoje, por hora' : 'Por dia'}
            note={days === 1 ? 'Visualizações por hora · horário de Brasília' : `${shortDate(data.from)} a ${shortDate(data.to)} · horário de Brasília`}
          >
            {!t!.views ? (
              <Typography variant="body2" sx={{ opacity: 0.6 }}>
                Nenhuma visita registrada no período.
              </Typography>
            ) : days === 1 ? (
              <HoursChart hours={data.hours} />
            ) : (
              <DailyChart daily={data.daily} />
            )}
          </Card>

          <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            <Card title="Páginas mais vistas">
              <Ranking rows={data.pages} label={pageLabel} />
            </Card>
            <Card title="Picos mais vistos">
              <Ranking rows={data.spots} label={spotLabel} />
            </Card>
            <Card title="De onde vêm" note="Origem na chegada ao site">
              <Ranking rows={merge(data.sources, sourceLabel)} />
            </Card>
            {days > 1 && (
              <Card title="Horários de pico" note="Visualizações por hora do dia, somadas no período">
                <HoursChart hours={data.hours} />
              </Card>
            )}
            <Card title="Aparelhos">
              <Ranking rows={data.devices} label={(k) => DEVICE[k] ?? k} />
            </Card>
            <Card title="Navegadores e sistemas">
              <Ranking rows={data.browsers} limit={5} />
              <Box sx={{ mt: 1.5 }}>
                <Ranking rows={data.systems} limit={5} />
              </Box>
            </Card>
            {data.campaigns.length > 0 && (
              <Card title="Campanhas" note="Links com ?utm_source=">
                <Ranking rows={data.campaigns} />
              </Card>
            )}
          </Box>

          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            Medidor próprio, sem cookies: não guarda IP e não reconhece a mesma pessoa em dias diferentes. Robôs, a área de administração e as contas da moderação não entram na
            conta. Os dados ficam guardados por 13 meses.
          </Typography>
        </>
      )}
    </Stack>
  )
}
