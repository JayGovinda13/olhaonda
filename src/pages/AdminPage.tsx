import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, InputAdornment, Link, Paper, Skeleton, Stack, Switch, Tab, Tabs, TextField, Tooltip, Typography } from '@mui/material'
import { EditPencil, Trash } from 'iconoir-react'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link as RouterLink, Navigate } from 'react-router'
import { useAuth } from '../auth/context'
import { TrafficPanel } from '../components/admin/TrafficPanel'
import { UserDetailDialog } from '../components/admin/UserDetailDialog'
import { backend, type AdminAction, type AdminContent, type AdminEmailStats, type AdminOverview, type AdminReport, type AdminUser } from '../backend'
import { ALL_SPOTS } from '../data/spots'
import { usePageMeta } from '../lib/meta'
import { dateTime, timeAgo } from '../lib/time'
import { alpha, brand } from '../theme'

type TabKey = 'resumo' | 'acessos' | 'denuncias' | 'mensagens' | 'pessoas' | 'historico'
type Filter = 'active' | 'suspended' | 'staff' | 'all' | 'unconfirmed' | 'reported' | 'quiet'
type Sort = 'created' | 'lastSeen' | 'activity'

const activity = (u: AdminUser) => (u.threads ?? 0) + (u.posts ?? 0)
/** Última vez que a conta usou o site: a última visita, ou o último login se for mais recente. */
const lastSeen = (u: AdminUser) => [u.lastSeenAt, u.lastSignInAt].filter((x): x is string => !!x).sort().pop() ?? null

const ACTION: Record<AdminAction, string> = {
  liberou: 'reativou a conta de',
  bloqueou: 'suspendeu a conta de',
  editou: 'editou o perfil de',
  apagou: 'apagou uma mensagem de',
  dispensou: 'dispensou uma denúncia',
  promoveu: 'mudou o papel de',
  removeu: 'removeu uma conta',
}

/** Administração: números, denúncias, mensagens do fórum e pessoas, para moderar a comunidade. */
export default function AdminPage() {
  const { user, ready } = useAuth()
  usePageMeta({ title: 'Administração · OlhaOnda', description: 'Moderação do fórum e das contas.', path: '/admin' })
  if (ready && !(user?.isAdmin || user?.isModerator)) return <Navigate to="/" replace />
  if (!user) return null
  return <AdminPanel />
}

function AdminPanel() {
  const { user } = useAuth()
  const [data, setData] = useState<AdminOverview | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [tab, setTab] = useState<TabKey>('resumo')

  const load = useCallback(async () => {
    try {
      setData(await backend.admin.overview())
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível carregar.')
    }
  }, [])
  useEffect(() => {
    let alive = true
    backend.admin
      .overview()
      .then((d) => alive && setData(d))
      .catch((e: unknown) => alive && setError(e instanceof Error ? e.message : 'Não foi possível carregar.'))
    return () => {
      alive = false
    }
  }, [])

  // roda uma ação da moderação e recarrega
  const act = useCallback(
    async (fn: () => Promise<void>) => {
      try {
        await fn()
        await load()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Não foi possível concluir.')
      }
    },
    [load],
  )

  const open = data?.stats.openReports ?? 0

  return (
    <Stack spacing={2.5} sx={{ maxWidth: 900, mx: 'auto' }}>
      <Box>
        <Typography variant="h4" component="h1">
          {user?.isAdmin ? 'Administração' : 'Moderação'}
        </Typography>
        <Typography sx={{ opacity: 0.75 }}>
          {user?.isAdmin ? 'Qualquer pessoa pode criar conta. Aqui você acompanha a comunidade, trata as denúncias e remove o que não deve ficar.' : 'Moderação do fórum: trate as denúncias, apague o que quebra as regras e suspenda contas.'}
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {!data ? (
        <Skeleton variant="rounded" height={260} sx={{ borderRadius: '18px' }} />
      ) : (
        <>
          <Tabs value={tab} onChange={(_, v: TabKey) => setTab(v)} variant="scrollable" scrollButtons="auto" aria-label="Seções da administração">
            <Tab value="resumo" label="Resumo" />
            {user?.isAdmin && <Tab value="acessos" label="Acessos" />}
            <Tab value="denuncias" label={open ? `Denúncias (${open})` : 'Denúncias'} />
            <Tab value="mensagens" label="Mensagens" />
            <Tab value="pessoas" label="Pessoas" />
            <Tab value="historico" label="Histórico" />
          </Tabs>
          {tab === 'resumo' && <Summary data={data} go={setTab} isAdmin={Boolean(user?.isAdmin)} />}
          {tab === 'acessos' && user?.isAdmin && <TrafficPanel />}
          {tab === 'denuncias' && <Reports reports={data.reports} act={act} />}
          {tab === 'mensagens' && <Messages items={data.recent} act={act} />}
          {tab === 'pessoas' && <People users={data.users} nominations={data.nominations} act={act} reload={load} isAdmin={Boolean(user?.isAdmin)} />}
          {tab === 'historico' && <History audit={data.audit} />}
          {tab !== 'acessos' && (
            <Button onClick={() => void load()} sx={{ alignSelf: 'flex-start' }}>
              Atualizar
            </Button>
          )}
        </>
      )}
    </Stack>
  )
}

function Tile({ label, value, hint, accent, onClick }: { label: string; value: number | string; hint?: string; accent?: boolean; onClick?: () => void }) {
  return (
    <Paper
      onClick={onClick}
      sx={{ p: 2, flex: '1 1 150px', minWidth: 140, bgcolor: accent ? alpha(brand.plum, 0.1) : undefined, cursor: onClick ? 'pointer' : undefined, '&:hover': onClick ? { bgcolor: alpha(brand.plum, 0.08) } : undefined }}
    >
      <Typography sx={{ fontWeight: 800, fontSize: 28, lineHeight: 1.1 }}>{typeof value === 'number' ? value.toLocaleString('pt-BR') : value}</Typography>
      <Typography variant="body2" sx={{ opacity: 0.7 }}>
        {label}
      </Typography>
      {hint && (
        <Typography variant="caption" sx={{ opacity: 0.55, display: 'block', mt: 0.25 }}>
          {hint}
        </Typography>
      )}
    </Paper>
  )
}

function Group({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <Box>
      <Typography sx={{ fontWeight: 800 }}>{title}</Typography>
      {subtitle && (
        <Typography variant="caption" sx={{ opacity: 0.6 }}>
          {subtitle}
        </Typography>
      )}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 1 }}>{children}</Box>
    </Box>
  )
}

const DAY = 86_400_000
const pct = (n: number, total: number) => (total ? `${Math.round((n / total) * 100)}%` : '–')

/** Uma pessoa numa lista curta do resumo: nome, quando e o que mais ajudar. */
function PersonLine({ u, at, extra, onOpen }: { u: AdminUser; at: string; extra?: string; onOpen?: () => void }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', flexWrap: 'wrap', rowGap: 0 }}>
      <Typography sx={{ fontWeight: 700, flex: '1 1 160px', minWidth: 0 }} noWrap>
        {onOpen ? (
          <Link component="button" onClick={onOpen} sx={{ fontWeight: 700, color: 'inherit', textAlign: 'left' }}>
            {u.name}
          </Link>
        ) : (
          u.name
        )}
        {u.username ? <Box component="span" sx={{ opacity: 0.55, fontWeight: 500 }}> @{u.username}</Box> : null}
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.75 }}>
        {dateTime(at)} · {timeAgo(at)}
        {extra ? ` · ${extra}` : ''}
      </Typography>
    </Stack>
  )
}

function Summary({ data, go, isAdmin }: { data: AdminOverview; go: (t: TabKey) => void; isAdmin: boolean }) {
  const s = data.stats
  const [viewing, setViewing] = useState<string | null>(null)
  const [now] = useState(() => Date.now())
  const [mail, setMail] = useState<AdminEmailStats | null>(null)
  useEffect(() => {
    if (isAdmin) backend.admin.emailStats().then(setMail, () => setMail(null))
  }, [isAdmin])

  const info = useMemo(() => {
    const since = (iso: string | null | undefined, days: number) => !!iso && now - new Date(iso).getTime() < days * DAY
    const users = data.users
    const logged = users.filter((u) => lastSeen(u))
    // mensagens do fórum nos últimos 7 dias (a lista traz as 30 últimas de cada tipo)
    const threads7 = data.recent.filter((m) => m.kind === 'thread' && since(m.createdAt, 7)).length
    const posts7 = data.recent.filter((m) => m.kind === 'post' && since(m.createdAt, 7)).length
    const capped = threads7 >= 30 || posts7 >= 30
    const sources = new Map<string, number>()
    for (const u of users) if (since(u.createdAt, 30)) sources.set(u.source || 'sem campanha', (sources.get(u.source || 'sem campanha') ?? 0) + 1)
    return {
      login1: users.filter((u) => since(lastSeen(u), 1)).length,
      login7: users.filter((u) => since(lastSeen(u), 7)).length,
      login30: users.filter((u) => since(lastSeen(u), 30)).length,
      away30: users.filter((u) => !since(lastSeen(u), 30) && !since(u.createdAt, 30)).length,
      unconfirmed: users.filter((u) => !u.emailConfirmed).length,
      posters: users.filter((u) => activity(u) > 0).length,
      withFavorites: users.filter((u) => (u.favorites ?? 0) > 0).length,
      reported: users.filter((u) => (u.reportsAgainst ?? 0) > 0).length,
      forum7: `${threads7 + posts7}${capped ? '+' : ''}`,
      threads7,
      posts7,
      lastLogins: [...logged].sort((a, b) => (lastSeen(b) ?? '').localeCompare(lastSeen(a) ?? '')).slice(0, 8),
      newest: users.slice(0, 5),
      sources: [...sources.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6),
      lastAction: data.audit[0],
    }
  }, [data, now])

  const partial = s.users > data.users.length

  return (
    <Stack spacing={2.5}>
      {s.openReports > 0 && (
        <Alert severity="warning" action={<Button color="inherit" onClick={() => go('denuncias')}>Ver</Button>}>
          {s.openReports} {s.openReports === 1 ? 'denúncia esperando' : 'denúncias esperando'} a moderação.
        </Alert>
      )}
      {isAdmin && info.unconfirmed > 0 && (
        <Alert severity="info" action={<Button color="inherit" onClick={() => go('pessoas')}>Ver</Button>}>
          {info.unconfirmed} {info.unconfirmed === 1 ? 'conta ainda não confirmou o e-mail' : 'contas ainda não confirmaram o e-mail'}.
        </Alert>
      )}

      <Group title="Contas" subtitle={`${s.active.toLocaleString('pt-BR')} ativas de ${s.users.toLocaleString('pt-BR')} (${pct(s.active, s.users)})`}>
        <Tile label="Contas" value={s.users} onClick={() => go('pessoas')} />
        <Tile label="Novas em 24 h" value={s.newToday} />
        <Tile label="Novas em 7 dias" value={s.new7d} />
        <Tile label="Suspensas" value={s.suspended} />
      </Group>

      {isAdmin && (
        <Group title="Quem está voltando" subtitle={`Pela última visita de cada conta com a conta aberta${partial ? ` (entre as ${data.users.length} mais recentes)` : ''}`}>
          <Tile label="Usaram em 24 h" value={info.login1} />
          <Tile label="Usaram em 7 dias" value={info.login7} hint={pct(info.login7, data.users.length) + ' das contas'} />
          <Tile label="Usaram em 30 dias" value={info.login30} hint={pct(info.login30, data.users.length) + ' das contas'} />
          <Tile label="Sumidas há 30+ dias" value={info.away30} hint="cadastro antigo e sem visita recente" />
        </Group>
      )}

      {isAdmin && mail && (
        <Group title="E-mails de volta" subtitle="Lembrete de confirmação e “volta pro mar”, nos últimos 30 dias">
          <Tile label="Sem confirmar o e-mail" value={mail.unconfirmed} hint="contas no total" onClick={() => go('pessoas')} />
          <Tile label="Lembretes enviados" value={mail.remindersSent30d} hint="link de confirmação de novo" />
          <Tile label="Volta pro mar enviados" value={mail.comebacksSent30d} hint={`${mail.inactive30d.toLocaleString('pt-BR')} sumidas há 30+ dias`} />
          <Tile label="Saíram da lista" value={mail.optedOut} hint="pelo link do e-mail" />
        </Group>
      )}

      <Group title="Comunidade">
        <Tile label="Mensagens em 7 dias" value={info.forum7} hint={`${info.threads7} ${info.threads7 === 1 ? 'tópico' : 'tópicos'} · ${info.posts7} ${info.posts7 === 1 ? 'resposta' : 'respostas'}`} onClick={() => go('mensagens')} />
        <Tile label="Mensagens no total" value={s.threads + s.posts} hint={`${s.threads.toLocaleString('pt-BR')} ${s.threads === 1 ? 'tópico' : 'tópicos'} · ${s.posts.toLocaleString('pt-BR')} ${s.posts === 1 ? 'resposta' : 'respostas'}`} />
        <Tile label="Com picos favoritos" value={s.favorites} hint={pct(s.favorites, s.users) + ' das contas'} />
        {isAdmin && <Tile label="Já postaram no fórum" value={info.posters} hint={pct(info.posters, data.users.length) + ' das contas'} />}
        <Tile label="Denúncias abertas" value={s.openReports} accent={s.openReports > 0} onClick={() => go('denuncias')} />
      </Group>

      {isAdmin && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1.5 }}>
          <Paper sx={{ p: 2 }}>
            <Typography sx={{ fontWeight: 800 }}>Últimas visitas</Typography>
            <Typography variant="caption" sx={{ opacity: 0.6 }}>
              Data e hora de Brasília
            </Typography>
            <Stack spacing={0.75} sx={{ mt: 1 }}>
              {info.lastLogins.length ? info.lastLogins.map((u) => <PersonLine key={u.id} u={u} at={lastSeen(u)!} onOpen={() => setViewing(u.id)} />) : <Typography variant="body2">Ninguém visitou ainda.</Typography>}
            </Stack>
          </Paper>
          <Paper sx={{ p: 2 }}>
            <Typography sx={{ fontWeight: 800 }}>Cadastros mais recentes</Typography>
            <Typography variant="caption" sx={{ opacity: 0.6 }}>
              Data do cadastro e origem
            </Typography>
            <Stack spacing={0.75} sx={{ mt: 1 }}>
              {info.newest.length ? (
                info.newest.map((u) => <PersonLine key={u.id} u={u} at={u.createdAt} extra={[u.source ? `via ${u.source}` : '', u.emailConfirmed ? '' : 'e-mail não confirmado'].filter(Boolean).join(' · ')} onOpen={() => setViewing(u.id)} />)
              ) : (
                <Typography variant="body2">Nenhum cadastro ainda.</Typography>
              )}
            </Stack>
            {info.sources.length > 0 && (
              <Typography variant="body2" sx={{ mt: 1.5, opacity: 0.8 }}>
                <b>Origem dos cadastros em 30 dias:</b> {info.sources.map(([k, n]) => `${k} (${n})`).join(', ')}
              </Typography>
            )}
          </Paper>
        </Box>
      )}

      {data.topSpots.length > 0 && (
        <Paper sx={{ p: 2 }}>
          <Typography sx={{ fontWeight: 800, mb: 1 }}>Praias mais favoritadas</Typography>
          <Stack spacing={0.5}>
            {data.topSpots.slice(0, 10).map((t, i) => {
              const spot = ALL_SPOTS.find((x) => x.id === t.spotId)
              return (
                <Stack key={t.spotId} direction="row" spacing={1} sx={{ alignItems: 'baseline' }}>
                  <Typography variant="body2" sx={{ width: 22, opacity: 0.55, fontWeight: 700 }}>
                    {i + 1}.
                  </Typography>
                  <Typography sx={{ flex: 1, fontWeight: 700 }} noWrap>
                    {spot ? spot.name : t.spotId}
                    {spot ? <Box component="span" sx={{ opacity: 0.55, fontWeight: 500 }}> · {spot.city}</Box> : null}
                  </Typography>
                  <Typography sx={{ fontWeight: 800 }}>{t.count}</Typography>
                </Stack>
              )
            })}
          </Stack>
        </Paper>
      )}

      {info.lastAction && (
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          Última ação da moderação: {info.lastAction.admin ?? 'conta removida'} {ACTION[info.lastAction.action]}
          {info.lastAction.action === 'dispensou' || info.lastAction.action === 'removeu' ? '' : ` ${info.lastAction.target ?? 'uma conta removida'}`}, {timeAgo(info.lastAction.at)}.{' '}
          <Link component="button" onClick={() => go('historico')} sx={{ verticalAlign: 'baseline' }}>
            Ver histórico
          </Link>
        </Typography>
      )}

      <Paper sx={{ p: 2 }}>
        <Typography sx={{ fontWeight: 800, mb: 0.5 }}>Como moderar</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Denúncias: leia a mensagem e apague ou dispense. Mensagens: veja o que foi postado por último e apague spam na hora. Pessoas: suspenda quem quebra as regras (a conta perde o
          acesso ao fórum e aos avisos) ou remova contas de spam com tudo o que escreveram. As regras públicas estão em{' '}
          <Link component={RouterLink} to="/regras">
            /regras
          </Link>
          .
        </Typography>
      </Paper>
      {viewing && <UserDetailDialog key={viewing} userId={viewing} onClose={() => setViewing(null)} />}
    </Stack>
  )
}

function Empty({ text }: { text: string }) {
  return (
    <Typography sx={{ opacity: 0.65, py: 3, textAlign: 'center' }}>{text}</Typography>
  )
}

function Reports({ reports, act }: { reports: AdminReport[]; act: (fn: () => Promise<void>) => Promise<void> }) {
  if (!reports.length) return <Empty text="Nenhuma denúncia esperando. 🎉" />
  return (
    <Stack spacing={1.25}>
      {reports.map((r) => (
        <Paper key={r.id} sx={{ p: 2 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.5 }}>
            <Chip size="small" label={r.kind === 'thread' ? 'Tópico' : 'Resposta'} />
            <Typography variant="body2" sx={{ fontWeight: 800 }}>
              de {r.author ?? 'conta removida'}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.6 }}>
              denunciado por {r.reporter ?? 'conta removida'} · {timeAgo(r.createdAt)}
            </Typography>
          </Stack>
          <Typography sx={{ mt: 1, p: 1.25, borderRadius: '12px', bgcolor: alpha(brand.plum, 0.06), overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>{r.excerpt ?? '(conteúdo já removido)'}</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            <b>Motivo:</b> {r.reason}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1.25, flexWrap: 'wrap', rowGap: 1 }}>
            <Button size="small" variant="outlined" component={RouterLink} to={`/forum/${r.threadId}`}>
              Ver no fórum
            </Button>
            <Button
              size="small"
              variant="contained"
              color="error"
              onClick={() => {
                if (confirm('Apagar esta mensagem?')) void act(() => backend.admin.deleteContent(r.kind, r.targetId))
              }}
            >
              Apagar mensagem
            </Button>
            <Button size="small" onClick={() => void act(() => backend.admin.dismissReport(r.id))}>
              Dispensar denúncia
            </Button>
            {r.authorId && (
              <Button
                size="small"
                color="warning"
                onClick={() => {
                  const authorId = r.authorId
                  if (authorId && confirm(`Suspender a conta de ${r.author ?? 'esta pessoa'}?`)) void act(() => backend.admin.setAccess(authorId, false))
                }}
              >
                Suspender autor
              </Button>
            )}
          </Stack>
        </Paper>
      ))}
    </Stack>
  )
}

function Messages({ items, act }: { items: AdminContent[]; act: (fn: () => Promise<void>) => Promise<void> }) {
  if (!items.length) return <Empty text="Ainda não há mensagens no fórum." />
  return (
    <Stack spacing={1}>
      {items.map((m) => (
        <Paper key={`${m.kind}-${m.id}`} sx={{ p: 1.75, display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.5 }}>
              <Chip size="small" label={m.kind === 'thread' ? 'Tópico' : 'Resposta'} />
              <Typography variant="body2" sx={{ fontWeight: 800 }}>
                {m.author ?? 'conta removida'}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.6 }}>
                {timeAgo(m.createdAt)}
              </Typography>
              <Link component={RouterLink} to={`/forum/${m.threadId}`} variant="caption" sx={{ fontWeight: 700 }}>
                abrir
              </Link>
            </Stack>
            <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
              {m.excerpt}
            </Typography>
          </Box>
          <Tooltip title="Apagar">
            <IconButton
              size="small"
              aria-label="Apagar mensagem"
              onClick={() => {
                if (confirm('Apagar esta mensagem?')) void act(() => backend.admin.deleteContent(m.kind, m.id))
              }}
            >
              <Trash width={18} height={18} />
            </IconButton>
          </Tooltip>
        </Paper>
      ))}
    </Stack>
  )
}

function People({ users, nominations, act, reload, isAdmin }: { users: AdminUser[]; nominations: string[]; act: (fn: () => Promise<void>) => Promise<void>; reload: () => Promise<void>; isAdmin: boolean }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('created')
  const [editing, setEditing] = useState<AdminUser | null>(null)
  const [viewing, setViewing] = useState<string | null>(null)

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    const match = (u: AdminUser) => {
      switch (filter) {
        case 'all':
          return true
        case 'active':
          return !!u.approvedAt && u.role === 'user'
        case 'suspended':
          return !u.approvedAt && u.role === 'user'
        case 'staff':
          return u.role !== 'user'
        case 'unconfirmed':
          return !u.emailConfirmed
        case 'reported':
          return (u.reportsAgainst ?? 0) > 0
        case 'quiet':
          return activity(u) === 0 && (u.favorites ?? 0) === 0
      }
    }
    const filtered = users
      .filter(match)
      .filter((u) => !term || [u.name, u.username ?? '', u.email, u.city ?? '', u.source ?? ''].some((x) => x.toLowerCase().includes(term)))
    if (sort === 'lastSeen') return [...filtered].sort((a, b) => (lastSeen(b) ?? '').localeCompare(lastSeen(a) ?? ''))
    if (sort === 'activity') return [...filtered].sort((a, b) => activity(b) - activity(a) || (b.favorites ?? 0) - (a.favorites ?? 0))
    return filtered
  }, [users, filter, q, sort])

  return (
    <Stack spacing={1.5}>
      {isAdmin && <Nominate nominations={nominations} act={act} />}
      <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75 }}>
        {(
          [
            ['all', 'Todas'],
            ['active', 'Ativas'],
            ['suspended', 'Suspensas'],
            ['staff', 'Moderação'],
            ...(isAdmin
              ? ([
                  ['unconfirmed', 'E-mail não confirmado'],
                  ['reported', 'Com denúncias'],
                  ['quiet', 'Sem atividade'],
                ] as const)
              : []),
          ] as const
        ).map(([k, label]) => (
          <Chip
            key={k}
            label={label}
            clickable
            variant={filter === k ? 'filled' : 'outlined'}
            onClick={() => setFilter(k)}
            sx={filter === k ? { bgcolor: brand.plum, color: brand.sand, fontWeight: 800, '&:hover': { bgcolor: brand.plum } } : { fontWeight: 700 }}
          />
        ))}
      </Stack>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <TextField size="small" placeholder={isAdmin ? 'Buscar por nome, apelido, e-mail, cidade ou origem' : 'Buscar por nome, apelido ou cidade'} value={q} onChange={(e) => setQ(e.target.value)} fullWidth />
        {isAdmin && (
          <TextField select size="small" label="Ordenar" value={sort} onChange={(e) => setSort(e.target.value as Sort)} sx={{ minWidth: 230 }} slotProps={{ select: { native: true } }}>
            <option value="created">Cadastro mais recente</option>
            <option value="lastSeen">Última visita</option>
            <option value="activity">Mais ativas no fórum</option>
          </TextField>
        )}
      </Stack>
      <Typography variant="caption" sx={{ opacity: 0.6 }}>
        {list.length === users.length ? `Mostrando as ${users.length} contas mais recentes.` : `${list.length} de ${users.length} contas mais recentes.`}
      </Typography>
      {list.length === 0 && <Empty text="Nenhuma pessoa encontrada." />}
      {list.map((u) => {
        const staff = u.role !== 'user'
        return (
          <Paper key={u.id} sx={{ p: 1.75, display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 220px', minWidth: 0 }}>
              <Typography sx={{ fontWeight: 800 }} noWrap>
                {u.name}
                {u.username ? <Box component="span" sx={{ opacity: 0.55, fontWeight: 600 }}> @{u.username}</Box> : null}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.75, wordBreak: 'break-all' }}>
                {u.email}
                {u.city ? ` · ${u.city}` : ''}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.55 }}>
                cadastro {isAdmin ? dateTime(u.createdAt) : timeAgo(u.createdAt)}
                {isAdmin && u.lastSignInAt !== undefined && (() => {
                  const seen = lastSeen(u)
                  const login = u.lastSignInAt ? ` · último login ${dateTime(u.lastSignInAt)}` : ''
                  return ` · última visita ${seen ? `${dateTime(seen)} (${timeAgo(seen)})` : 'nunca'}${seen !== u.lastSignInAt ? login : ''}`
                })()}
                {!u.emailConfirmed && ' · e-mail ainda não confirmado'}
              </Typography>
              {isAdmin && (
                <Stack direction="row" spacing={0.5} sx={{ mt: 0.5, flexWrap: 'wrap', rowGap: 0.5 }}>
                  {u.source && <Chip size="small" variant="outlined" label={`origem: ${u.source}`} />}
                  <Chip size="small" variant="outlined" label={`${u.threads ?? 0} ${u.threads === 1 ? 'tópico' : 'tópicos'} · ${u.posts ?? 0} ${u.posts === 1 ? 'resposta' : 'respostas'}`} />
                  <Chip size="small" variant="outlined" label={`${u.favorites ?? 0} ${u.favorites === 1 ? 'pico favorito' : 'picos favoritos'}`} />
                  {(u.reportsAgainst ?? 0) > 0 && <Chip size="small" color="error" variant="outlined" label={`${u.reportsAgainst} ${u.reportsAgainst === 1 ? 'denúncia' : 'denúncias'}`} />}
                </Stack>
              )}
            </Box>
            {staff && <Chip size="small" label={u.role === 'admin' ? 'Administrador' : 'Moderador'} sx={{ bgcolor: alpha(brand.plum, 0.12), fontWeight: 700 }} />}
            {isAdmin && (
              <Button size="small" variant="outlined" onClick={() => setViewing(u.id)}>
                Ver ficha
              </Button>
            )}
            {isAdmin && (
              <IconButton size="small" aria-label={`Editar ${u.name}`} onClick={() => setEditing(u)}>
                <EditPencil width={18} height={18} />
              </IconButton>
            )}
            {u.role === 'user' && (
              <>
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, opacity: 0.8 }}>
                    {u.approvedAt ? 'Ativa' : 'Suspensa'}
                  </Typography>
                  <Switch
                    checked={!!u.approvedAt}
                    color="success"
                    onChange={(e) => {
                      const on = e.target.checked
                      if (on || confirm(`Suspender a conta de ${u.name}? Ela perde o acesso ao fórum e aos avisos.`)) void act(() => backend.admin.setAccess(u.id, on))
                    }}
                    slotProps={{ input: { 'aria-label': `Conta ativa de ${u.name}` } }}
                  />
                </Stack>
              </>
            )}
            {isAdmin && u.role !== 'admin' && (
              <>
                <Button size="small" onClick={() => void act(() => backend.admin.setRole(u.id, u.role === 'moderator' ? 'user' : 'moderator'))}>
                  {u.role === 'moderator' ? 'Tirar moderação' : 'Tornar moderador'}
                </Button>
                <Button
                  size="small"
                  color="error"
                  onClick={() => {
                    if (confirm(`Remover a conta de ${u.name} e tudo o que ela escreveu? Isso não pode ser desfeito.`)) void act(() => backend.admin.deleteUser(u.id))
                  }}
                >
                  Remover
                </Button>
              </>
            )}
          </Paper>
        )
      })}
      {viewing && <UserDetailDialog key={viewing} userId={viewing} onClose={() => setViewing(null)} />}
      {editing && (
        <EditDialog
          key={editing.id}
          user={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null)
            await reload()
          }}
        />
      )}
    </Stack>
  )
}

/** Nomear moderador pelo e-mail (vale na hora se a pessoa já tem conta; senão, quando ela criar a conta e confirmar o e-mail). */
function Nominate({ nominations, act }: { nominations: string[]; act: (fn: () => Promise<void>) => Promise<void> }) {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const submit = async () => {
    setBusy(true)
    setErr(null)
    setMsg(null)
    try {
      const result = await backend.admin.nominateModerator(email)
      await act(async () => {}) // só recarrega a lista
      setMsg(result === 'promovido' ? 'Pronto: essa pessoa já é moderadora.' : 'Nomeação guardada: ela vira moderadora quando criar a conta e confirmar o e-mail.')
      setEmail('')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Não foi possível nomear.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <Paper sx={{ p: 2 }}>
      <Typography sx={{ fontWeight: 800 }}>Nomear moderador</Typography>
      <Typography variant="body2" sx={{ opacity: 0.7, mb: 1.25 }}>
        Escreva o e-mail da pessoa. Se ela já tem conta, vira moderadora agora; se não tem, a nomeação fica guardada e vale quando ela criar a conta e confirmar o e-mail.
        Moderadores tratam denúncias, apagam mensagens e suspendem contas, mas não veem e-mails.
      </Typography>
      {err && (
        <Alert severity="error" sx={{ mb: 1 }}>
          {err}
        </Alert>
      )}
      {msg && (
        <Alert severity="success" onClose={() => setMsg(null)} sx={{ mb: 1 }}>
          {msg}
        </Alert>
      )}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <TextField size="small" type="email" label="E-mail da pessoa" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
        <Button variant="contained" disabled={busy || !email.includes('@')} onClick={() => void submit()} sx={{ whiteSpace: 'nowrap' }}>
          Nomear moderador
        </Button>
      </Stack>
      {nominations.length > 0 && (
        <Stack spacing={0.5} sx={{ mt: 1.5 }}>
          <Typography variant="caption" sx={{ opacity: 0.65 }}>
            Esperando criar a conta:
          </Typography>
          {nominations.map((m) => (
            <Stack key={m} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="body2" sx={{ flex: 1, wordBreak: 'break-all' }}>
                {m}
              </Typography>
              <Button size="small" color="warning" onClick={() => void act(() => backend.admin.cancelNomination(m))}>
                Cancelar
              </Button>
            </Stack>
          ))}
        </Stack>
      )}
    </Paper>
  )
}

function History({ audit }: { audit: AdminOverview['audit'] }) {
  if (!audit.length) return <Empty text="Nada registrado ainda." />
  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={0.5}>
        {audit.map((a, i) => (
          <Typography key={i} variant="body2" sx={{ opacity: 0.85 }}>
            {timeAgo(a.at)} · {a.admin ?? 'conta removida'} {ACTION[a.action]}
            {a.action === 'dispensou' || a.action === 'removeu' ? '' : ` ${a.target ?? 'uma conta removida'}`}
          </Typography>
        ))}
      </Stack>
    </Paper>
  )
}

/** Editar o nome e o apelido de uma pessoa. */
function EditDialog({ user, onClose, onSaved }: { user: AdminUser; onClose: () => void; onSaved: () => Promise<void> }) {
  const [name, setName] = useState(user.name)
  const [username, setUsername] = useState(user.username ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const save = async () => {
    setBusy(true)
    setError(null)
    try {
      await backend.admin.updateProfile(user.id, name, username.trim() || null)
      await onSaved()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível salvar.')
      setBusy(false)
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Editar pessoa</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Typography variant="body2" sx={{ opacity: 0.7, wordBreak: 'break-all' }}>
            {user.email}
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Nome" required value={name} onChange={(e) => setName(e.target.value)} slotProps={{ htmlInput: { maxLength: 60 } }} autoFocus />
          <TextField
            label="Apelido"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, '').slice(0, 24))}
            helperText="De 3 a 24 letras minúsculas, números, ponto ou _. Deixe vazio para ficar sem apelido."
            slotProps={{ input: { startAdornment: <InputAdornment position="start">@</InputAdornment> } }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" disabled={busy || !name.trim()} onClick={() => void save()}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  )
}
