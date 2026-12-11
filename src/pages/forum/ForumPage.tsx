import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Link,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { ArrowRight, ChatBubble, Plus } from 'iconoir-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router'
import { useAuth } from '../../auth/context'
import { backend, FORUM_CATEGORIES, USER_CATEGORIES, type ForumCategory, type Thread } from '../../backend'
import { MentionField } from '../../components/community/MentionField'
import { SpotPicker } from '../../components/SpotPicker'
import { SPOTS } from '../../data/spots'
import { stripMarkdown } from '../../lib/markdown'
import { usePageMeta } from '../../lib/meta'
import { dayLabel } from '../../lib/surf'
import { timeAgo } from '../../lib/time'
import { alpha, brand } from '../../theme'
import { localNow } from '../../../supabase/functions/_shared/core/time.ts'

const catLabel = (id: ForumCategory) => FORUM_CATEGORIES.find((c) => c.id === id)?.label ?? id
const spotName = (id: string | null) => (id ? SPOTS.find((s) => s.id === id)?.name : null)
const isUserCategory = (c: string | null): c is ForumCategory => USER_CATEGORIES.some((u) => u.id === c)

/** "Previsão qui 10/12: 1,0–1,7 m, sem vento…" -> "1,0–1,7 m, sem vento…" (a data já está no cabeçalho do dia) */
const dailySummary = (title: string) => title.replace(/^Previsão [^:]+:\s*/, '')

/** Uma linha de prévia do texto do tópico, sem as marcas do Markdown. */
const excerpt = (body: string) => stripMarkdown(body).replace(/\s+/g, ' ').trim().slice(0, 180)

/** Dias da previsão, do mais novo para o mais antigo: [{ date, threads }] */
function byDay(daily: Thread[]) {
  const days = new Map<string, Thread[]>()
  for (const t of daily) {
    const d = t.forecastDate ?? t.createdAt.slice(0, 10)
    days.set(d, [...(days.get(d) ?? []), t])
  }
  return [...days.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, threads]) => ({ date, threads: threads.sort((a, b) => (spotName(a.spotId) ?? '').localeCompare(spotName(b.spotId) ?? '', 'pt-BR')) }))
}

function dayHeading(date: string) {
  const today = localNow().date
  const yesterday = localNow(new Date(Date.now() - 86400000)).date
  const { wd, dm } = dayLabel(date)
  if (date === today) return `Hoje · ${wd} ${dm}`
  if (date === yesterday) return `Ontem · ${wd} ${dm}`
  return `${wd} ${dm}`
}

type View = 'conversas' | 'previsao'
type Lists = { key: string; people: Thread[]; daily: Thread[] }

/**
 * Fórum geral, em duas abas: "Conversas" (os tópicos das pessoas, que antes sumiam no meio dos resumos automáticos)
 * e "Previsão do dia" (os resumos do OlhaOnda agrupados por dia). Endereços antigos com ?cat=previsao abrem a segunda aba.
 */
export default function ForumPage() {
  usePageMeta({ title: 'Fórum de surf e bodyboard · OlhaOnda', description: 'Fórum do OlhaOnda: conversa sobre picos, condições do mar, pranchas e trips, com o resumo da previsão do dia em cada pico.', path: '/forum' })
  const [params, setParams] = useSearchParams()
  const view: View = params.get('ver') === 'previsao' || params.get('cat') === 'previsao' ? 'previsao' : 'conversas'
  const rawCat = params.get('cat')
  const category = view === 'conversas' && isUserCategory(rawCat) ? rawCat : null
  const spotId = params.get('pico')
  const spot = SPOTS.find((s) => s.id === spotId) ?? null
  const [result, setResult] = useState<Lists | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { requireLogin } = useAuth()
  const navigate = useNavigate()
  const key = `${category}|${spotId}`
  const composing = params.get('novo') === '1'

  useEffect(() => {
    document.title = 'Fórum · OlhaOnda'
    let alive = true
    Promise.all([
      backend.forum.listThreads({ category, spotId, kind: 'user' }),
      // ~14 picos por dia: 150 cobre uma semana e pouco no geral; num pico só, um mês
      backend.forum.listThreads({ spotId, kind: 'daily', limit: spotId ? 30 : 150 }),
    ])
      .then(([people, daily]) => alive && setResult({ key, people, daily }))
      .catch((e: Error) => alive && setError(e.message))
    return () => {
      alive = false
    }
  }, [category, spotId, key])

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace: true })
  }

  const setView = (v: View) => update({ ver: v === 'previsao' ? 'previsao' : null, cat: null })

  const openComposer = async () => {
    if (await requireLogin('Entre para criar um tópico no fórum.')) update({ novo: '1' })
  }

  const lists = result?.key === key ? result : null
  const days = lists ? byDay(lists.daily) : []

  return (
    <Stack spacing={2.5}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-end' } }}>
        <Box>
          <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 32, md: 40 } }}>
            Fórum
          </Typography>
          <Typography sx={{ opacity: 0.7 }}>
            Condições, picos, equipamento e trips. Respeite o local e o próximo ·{' '}
            <Link component={RouterLink} to="/regras" color="secondary" sx={{ fontWeight: 700 }}>
              Regras
            </Link>
          </Typography>
        </Box>
        <Button variant="contained" size="large" startIcon={<Plus width={18} height={18} />} onClick={() => void openComposer()} sx={{ borderRadius: 99 }}>
          Novo tópico
        </Button>
      </Stack>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ alignItems: { md: 'center' }, justifyContent: 'space-between' }}>
        <Tabs value={view} onChange={(_, v: View) => setView(v)} aria-label="Seções do fórum" sx={{ minHeight: 40, '& .MuiTab-root': { minHeight: 40, fontWeight: 800, textTransform: 'none', fontSize: 15 } }}>
          <Tab value="conversas" label="Conversas" />
          <Tab value="previsao" label="Previsão do dia" />
        </Tabs>
        <SpotPicker value={spot} onChange={(s) => update({ pico: s?.id ?? null })} allowEmpty locate={false} placeholder="Filtrar por pico" width={320} />
      </Stack>

      {spot && (
        <Alert severity="info" variant="outlined" action={<Button component={RouterLink} to={`/pico/${spot.id}/forum`}>Abrir</Button>}>
          {spot.name} tem um fórum próprio, com o resumo diário da previsão.
        </Alert>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {view === 'conversas' ? (
        <>
          {days[0] && <TodayStrip date={days[0].date} threads={days[0].threads} onMore={() => setView('previsao')} />}

          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            <Chip sx={{ height: 36, fontSize: 13.5 }} label="Todas" onClick={() => update({ cat: null })} color={!category ? 'primary' : 'default'} variant={!category ? 'filled' : 'outlined'} />
            {USER_CATEGORIES.map((c) => (
              <Chip
                key={c.id}
                label={c.label}
                sx={{ height: 36, fontSize: 13.5 }}
                onClick={() => update({ cat: c.id })}
                color={category === c.id ? 'primary' : 'default'}
                variant={category === c.id ? 'filled' : 'outlined'}
              />
            ))}
          </Stack>

          <Paper sx={{ overflow: 'hidden' }}>
            {!lists && <ListSkeleton />}
            {lists?.people.length === 0 && (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography sx={{ fontWeight: 700 }}>{category || spot ? 'Nenhum tópico com esse filtro ainda.' : 'Nenhum tópico por aqui ainda.'}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.7, mb: 2 }}>
                  Seja o primeiro a contar como está o mar.
                </Typography>
                <Button variant="outlined" startIcon={<Plus width={16} height={16} />} onClick={() => void openComposer()} sx={{ borderRadius: 99 }}>
                  Abrir um tópico
                </Button>
              </Box>
            )}
            {lists?.people.map((t, i) => <PersonThreadRow key={t.id} t={t} first={i === 0} showCategory={!category} />)}
          </Paper>
        </>
      ) : (
        <Stack spacing={2}>
          {!lists && (
            <Paper sx={{ overflow: 'hidden' }}>
              <ListSkeleton />
            </Paper>
          )}
          {lists && days.length === 0 && (
            <Alert severity="info" variant="outlined">
              O resumo da previsão é publicado às 5h nos picos que alguém favoritou.
            </Alert>
          )}
          {days.map((d) => (
            <Box key={d.date} component="section">
              <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
                {dayHeading(d.date)}
              </Typography>
              <Paper sx={{ overflow: 'hidden' }}>
                {d.threads.map((t, i) => (
                  <DailyRow key={t.id} t={t} first={i === 0} />
                ))}
              </Paper>
            </Box>
          ))}
        </Stack>
      )}

      <NewThreadDialog
        open={composing}
        defaultSpot={spotId}
        defaultCategory={category}
        onClose={() => update({ novo: null })}
        onCreated={(t) => navigate(`/forum/${t.id}`)}
      />
    </Stack>
  )
}

function ListSkeleton() {
  return Array.from({ length: 4 }, (_, i) => (
    <Box key={i} sx={{ p: 2.5, borderTop: i ? 1 : 0, borderColor: 'divider' }}>
      <Skeleton width="60%" height={28} />
      <Skeleton width="30%" />
    </Box>
  ))
}

/** A previsão mais recente em uma faixa só: um atalho por pico, sem ocupar a lista de conversas. */
function TodayStrip({ date, threads, onMore }: { date: string; threads: Thread[]; onMore: () => void }) {
  const isToday = date === localNow().date
  const { wd, dm } = dayLabel(date)
  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, border: `1.5px solid ${alpha(brand.green, 0.45)}` }}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1.25, gap: 1 }}>
        <Typography sx={{ fontWeight: 800 }}>{isToday ? `Previsão de hoje · ${wd} ${dm}` : `Última previsão · ${wd} ${dm}`}</Typography>
        <Button size="small" onClick={onMore} endIcon={<ArrowRight width={16} height={16} />}>
          Ver por pico
        </Button>
      </Stack>
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
        {threads.map((t) => (
          <Chip
            key={t.id}
            component={RouterLink}
            to={`/forum/${t.id}`}
            clickable
            label={`${spotName(t.spotId) ?? 'Pico'}${t.replyCount ? ` · ${t.replyCount}` : ''}`}
            variant="outlined"
            sx={{ height: 30, fontSize: 13 }}
          />
        ))}
      </Stack>
    </Paper>
  )
}

function PersonThreadRow({ t, first, showCategory }: { t: Thread; first: boolean; showCategory: boolean }) {
  const preview = excerpt(t.body)
  return (
    <ButtonBase
      component={RouterLink}
      to={`/forum/${t.id}`}
      sx={{
        display: 'flex',
        width: '100%',
        textAlign: 'left',
        gap: 2,
        p: { xs: 2, sm: 2.5 },
        borderTop: first ? 0 : 1,
        borderColor: 'divider',
        alignItems: 'center',
        '&:hover': { bgcolor: alpha(brand.purple, 0.04) },
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {(showCategory || t.spotId) && (
          <Stack direction="row" spacing={1} sx={{ mb: 0.5, flexWrap: 'wrap', rowGap: 0.5 }}>
            {showCategory && <Chip size="small" label={catLabel(t.category)} sx={{ height: 24, fontSize: 12, bgcolor: alpha(brand.green, 0.14), color: brand.deepGreen }} />}
            {t.spotId && <Chip size="small" label={spotName(t.spotId)} variant="outlined" sx={{ height: 24, fontSize: 12 }} />}
          </Stack>
        )}
        <Typography sx={{ fontWeight: 800, fontSize: 17 }}>{t.title}</Typography>
        {preview && (
          <Typography variant="body2" noWrap sx={{ opacity: 0.8 }}>
            {preview}
          </Typography>
        )}
        <Typography variant="body2" sx={{ opacity: 0.65 }}>
          {t.authorName}{t.authorUsername ? ` @${t.authorUsername}` : ''} · {t.replyCount ? `última resposta ${timeAgo(t.lastActivityAt)}` : timeAgo(t.createdAt)}
        </Typography>
      </Box>
      <Stack sx={{ alignItems: 'center', minWidth: 48, color: brand.plum }}>
        <ChatBubble width={18} height={18} />
        <Typography sx={{ fontWeight: 800, fontSize: 14 }}>{t.replyCount}</Typography>
      </Stack>
    </ButtonBase>
  )
}

function DailyRow({ t, first }: { t: Thread; first: boolean }) {
  return (
    <ButtonBase
      component={RouterLink}
      to={`/forum/${t.id}`}
      sx={{
        display: 'flex',
        width: '100%',
        textAlign: 'left',
        gap: 2,
        px: { xs: 2, sm: 2.5 },
        py: 1.5,
        borderTop: first ? 0 : 1,
        borderColor: 'divider',
        alignItems: 'center',
        '&:hover': { bgcolor: alpha(brand.purple, 0.04) },
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 0, sm: 2 }, alignItems: { sm: 'baseline' } }}>
        <Typography sx={{ fontWeight: 800, minWidth: { sm: 220 } }}>{spotName(t.spotId) ?? 'Pico'}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          {dailySummary(t.title)}
        </Typography>
      </Box>
      <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', minWidth: 40, color: brand.plum, opacity: t.replyCount ? 1 : 0.5 }}>
        <ChatBubble width={16} height={16} />
        <Typography sx={{ fontWeight: 800, fontSize: 13 }}>{t.replyCount}</Typography>
      </Stack>
    </ButtonBase>
  )
}

export function NewThreadDialog({
  open,
  defaultSpot,
  defaultCategory,
  onClose,
  onCreated,
}: {
  open: boolean
  defaultSpot: string | null
  defaultCategory: ForumCategory | null
  onClose: () => void
  onCreated: (t: Thread) => void
}) {
  const phone = useMediaQuery(useTheme().breakpoints.down('sm')) // no celular o diálogo ocupa a tela toda
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState<ForumCategory>(defaultCategory && defaultCategory !== 'previsao' ? defaultCategory : 'condicoes')
  const [spotId, setSpotId] = useState<string | null>(defaultSpot)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user, requireLogin } = useAuth()

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!user && !(await requireLogin())) return
    setBusy(true)
    setError(null)
    try {
      onCreated(await backend.forum.createThread({ title: title.trim(), body: body.trim(), category, spotId }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível publicar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" fullScreen={phone} slotProps={{ paper: { component: 'form', onSubmit: submit, sx: { borderRadius: { xs: 0, sm: '24px' } } } as never }}>
      <DialogTitle sx={{ fontWeight: 800 }}>Novo tópico</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Título" required value={title} onChange={(e) => setTitle(e.target.value)} slotProps={{ htmlInput: { minLength: 3, maxLength: 140 } }} autoFocus />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField select label="Categoria" value={category} onChange={(e) => setCategory(e.target.value as ForumCategory)} sx={{ minWidth: 220 }}>
              {USER_CATEGORIES.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.label}
                </MenuItem>
              ))}
            </TextField>
            <SpotPicker
              value={SPOTS.find((s) => s.id === spotId) ?? null}
              onChange={(s) => setSpotId(s?.id ?? null)}
              allowEmpty
              locate={false}
              placeholder="Pico (opcional)"
              width="100%"
            />
          </Stack>
          <MentionField
            label="Mensagem"
            required
            multiline
            minRows={5}
            value={body}
            onChange={setBody}
            slotProps={{ htmlInput: { maxLength: 10000 } }}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 'max(16px, env(safe-area-inset-bottom))', sm: 3 } }}>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={busy}>
          Publicar
        </Button>
      </DialogActions>
    </Dialog>
  )
}
