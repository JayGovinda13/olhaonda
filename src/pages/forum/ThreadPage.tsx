import { Alert, Avatar, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, IconButton, Paper, Radio, RadioGroup, Skeleton, Stack, TextField, Tooltip, Typography } from '@mui/material'
import { ArrowLeft, EditPencil, Send, Trash, WarningTriangle } from 'iconoir-react'
import { Fragment, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router'
import { useAuth } from '../../auth/context'
import { backend, FORUM_CATEGORIES, type Post, type Thread } from '../../backend'
import { MentionField } from '../../components/community/MentionField'
import { MentionText } from '../../components/community/MentionText'
import { LogoMark } from '../../components/Logo'
import { SPOTS } from '../../data/spots'
import { stripMarkdown } from '../../lib/markdown'
import { usePageMeta } from '../../lib/meta'
import { timeAgo } from '../../lib/time'
import { brand } from '../../theme'

type MessageProps = {
  name: string
  username?: string | null
  at: string
  body: string
  editedAt?: string | null
  onDelete?: () => void
  onReport?: () => void
  onEdit?: () => void
  /** quando preenchido, aparece no lugar do texto (o editor) */
  editor?: ReactNode
  onMention?: (username: string) => void
  official?: boolean
}

/** Editor do texto de uma mensagem (com marcação de pessoas por @). */
function EditBox({ value, onChange, onSave, onCancel, busy, label, title, onTitle }: { value: string; onChange: (v: string) => void; onSave: () => void; onCancel: () => void; busy: boolean; label: string; title?: string; onTitle?: (v: string) => void }) {
  return (
    <Stack spacing={1.25} sx={{ mt: 0.75 }}>
      {onTitle && <TextField size="small" label="Título" value={title ?? ''} onChange={(e) => onTitle(e.target.value)} slotProps={{ htmlInput: { maxLength: 140 } }} fullWidth />}
      <MentionField multiline minRows={3} value={value} onChange={onChange} slotProps={{ htmlInput: { maxLength: 10000, 'aria-label': label } }} />
      <Stack direction="row" spacing={1}>
        <Button variant="contained" size="small" disabled={busy || !value.trim() || (onTitle ? (title ?? '').trim().length < 3 : false)} onClick={onSave}>
          Salvar
        </Button>
        <Button size="small" disabled={busy} onClick={onCancel}>
          Cancelar
        </Button>
      </Stack>
    </Stack>
  )
}

function Message({ name, username, at, body, editedAt, onDelete, onReport, onEdit, editor, onMention, official }: MessageProps) {
  return (
    <Stack direction="row" spacing={1.5}>
      {official ? (
        <Avatar sx={{ width: 36, height: 36, bgcolor: brand.sand, border: `1px solid ${brand.purple}22` }}>
          <LogoMark size={22} />
        </Avatar>
      ) : (
        <Avatar sx={{ width: 36, height: 36, bgcolor: brand.plum, color: brand.sand, fontWeight: 800, fontSize: 15 }}>
          {name.slice(0, 1).toUpperCase()}
        </Avatar>
      )}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline' }}>
          <Typography sx={{ fontWeight: 800 }}>{name}</Typography>
          {username &&
            (onMention ? (
              <Tooltip title={`Marcar @${username} na resposta`}>
                <Typography
                  component="button"
                  type="button"
                  variant="caption"
                  onClick={() => onMention(username)}
                  sx={{ border: 0, bgcolor: 'transparent', p: 0, cursor: 'pointer', color: brand.plum, fontWeight: 700, font: 'inherit', fontSize: 12.5 }}
                >
                  @{username}
                </Typography>
              </Tooltip>
            ) : (
              <Typography variant="caption" sx={{ color: brand.plum, fontWeight: 700 }}>
                @{username}
              </Typography>
            ))}
          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            {timeAgo(at)}
            {editedAt ? ' · editado' : ''}
          </Typography>
          <Box sx={{ flex: 1 }} />
          {onEdit && !editor && (
            <Tooltip title="Editar">
              <IconButton size="small" onClick={onEdit} aria-label="Editar mensagem">
                <EditPencil width={16} height={16} />
              </IconButton>
            </Tooltip>
          )}
          {onReport && (
            <Tooltip title="Denunciar">
              <IconButton size="small" onClick={onReport} aria-label="Denunciar mensagem">
                <WarningTriangle width={16} height={16} />
              </IconButton>
            </Tooltip>
          )}
          {onDelete && (
            <Tooltip title="Apagar">
              <IconButton size="small" onClick={onDelete} aria-label="Apagar mensagem">
                <Trash width={16} height={16} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
        {editor ?? <MentionText text={body} sx={{ overflowWrap: 'anywhere', mt: 0.5 }} />}
      </Box>
    </Stack>
  )
}

export default function ThreadPage() {
  const { id = '' } = useParams()
  const [data, setData] = useState<{ id: string; thread: Thread; posts: Post[] } | null | 'missing'>(null)
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user, requireLogin } = useAuth()
  // edição do tópico ('thread') ou de uma resposta (id dela)
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [titleDraft, setTitleDraft] = useState('')
  const [reporting, setReporting] = useState<{ kind: 'thread' | 'post'; id: string } | null>(null)
  const [reportDone, setReportDone] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    let alive = true
    backend.forum.getThread(id).then((r) => {
      if (!alive) return
      setData(r ? { id, ...r } : 'missing')
    })
    return () => {
      alive = false
    }
  }, [id])

  const current = data && data !== 'missing' && data.id === id ? data : null
  usePageMeta({
    title: current ? `${current.thread.title} · Fórum OlhaOnda` : 'Fórum · OlhaOnda',
    description: current ? stripMarkdown(current.thread.body).replace(/\s+/g, ' ').slice(0, 155) : 'Fórum do OlhaOnda: conversa sobre picos, condições do mar e equipamento.',
    path: `/forum/${id}`,
  })

  // clicar no @apelido de alguém coloca a marcação na resposta
  const mention = (username: string) => {
    setReply((r) => `${r}${r && !/\s$/.test(r) ? ' ' : ''}@${username} `)
    requestAnimationFrame(() => document.getElementById('forum-resposta')?.focus())
  }

  const send = async (e: FormEvent) => {
    e.preventDefault()
    if (!current || !reply.trim()) return
    if (!(await requireLogin('Entre para responder no fórum.'))) return
    setBusy(true)
    setError(null)
    try {
      const p = await backend.forum.reply(id, reply.trim())
      setData({ ...current, posts: [...current.posts, p], thread: { ...current.thread, replyCount: current.thread.replyCount + 1 } })
      setReply('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível responder.')
    } finally {
      setBusy(false)
    }
  }

  const startEdit = (what: string, text: string, title = '') => {
    setEditing(what)
    setDraft(text)
    setTitleDraft(title)
    setError(null)
  }
  const saveEdit = async () => {
    if (!current || !editing) return
    setBusy(true)
    setError(null)
    try {
      if (editing === 'thread') {
        const t = await backend.forum.editThread(id, { title: titleDraft.trim(), body: draft.trim() })
        setData({ ...current, thread: { ...current.thread, title: t.title, body: t.body, editedAt: t.editedAt } })
      } else {
        const p = await backend.forum.editPost(editing, draft.trim())
        setData({ ...current, posts: current.posts.map((x) => (x.id === p.id ? { ...x, body: p.body, editedAt: p.editedAt } : x)) })
      }
      setEditing(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível salvar a edição.')
    } finally {
      setBusy(false)
    }
  }

  const removeThread = async () => {
    if (!current || !confirm('Apagar este tópico e todas as respostas?')) return
    try {
      await backend.forum.deleteThread(id)
      navigate(current.thread.spotId ? `/pico/${current.thread.spotId}/forum` : '/forum', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível apagar.')
    }
  }

  const remove = async (postId: string) => {
    if (!current || !confirm('Apagar esta mensagem?')) return
    try {
      await backend.forum.deletePost(postId)
      setData({ ...current, posts: current.posts.filter((p) => p.id !== postId) })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível apagar.')
    }
  }

  if (data === 'missing') {
    return (
      <Alert severity="warning" action={<Button component={RouterLink} to="/forum">Voltar</Button>}>
        Tópico não encontrado.
      </Alert>
    )
  }

  const t = current?.thread
  const spot = t?.spotId ? SPOTS.find((s) => s.id === t.spotId) : null

  return (
    <Stack spacing={2}>
      <Box>
        <Button
          component={RouterLink}
          to={current?.thread.spotId ? `/pico/${current.thread.spotId}/forum` : '/forum'}
          startIcon={<ArrowLeft width={16} height={16} />}
          size="small"
        >
          {current?.thread.spotId ? `Fórum de ${SPOTS.find((s) => s.id === current.thread.spotId)?.name ?? 'pico'}` : 'Fórum'}
        </Button>
      </Box>

      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        {!t ? (
          <>
            <Skeleton width="70%" height={44} />
            <Skeleton width="40%" />
            <Skeleton height={100} />
          </>
        ) : (
          <>
            <Stack direction="row" spacing={1} sx={{ mb: 1.5, flexWrap: 'wrap', rowGap: 1 }}>
              <Chip size="small" label={FORUM_CATEGORIES.find((c) => c.id === t.category)?.label} />
              {spot && (
                <Chip
                  size="small"
                  variant="outlined"
                  component={RouterLink}
                  to={`/pico/${spot.id}${t.forecastDate ? `?t=${t.forecastDate}T07:00` : ''}`}
                  clickable
                  label={`Previsão de ${spot.name}`}
                />
              )}
            </Stack>
            <Typography variant="h4" component="h1" sx={{ mb: 3, overflowWrap: 'anywhere' }}>
              {t.title}
            </Typography>
            <Message
              name={t.authorName}
              username={t.authorUsername}
              at={t.createdAt}
              body={t.body}
              editedAt={t.editedAt}
              official={t.kind === 'daily'}
              onMention={user ? mention : undefined}
              onEdit={user?.id === t.authorId && t.kind === 'user' ? () => startEdit('thread', t.body, t.title) : undefined}
              onDelete={t.kind === 'user' && (user?.id === t.authorId || user?.isAdmin || user?.isModerator) ? () => void removeThread() : undefined}
              onReport={user?.approved && t.kind === 'user' && user.id !== t.authorId ? () => setReporting({ kind: 'thread', id: t.id }) : undefined}
              editor={
                editing === 'thread' ? (
                  <EditBox value={draft} onChange={setDraft} title={titleDraft} onTitle={setTitleDraft} onSave={() => void saveEdit()} onCancel={() => setEditing(null)} busy={busy} label="Texto do tópico" />
                ) : undefined
              }
            />
          </>
        )}
      </Paper>

      {current?.posts.map((p) => (
        <Fragment key={p.id}>
          <Paper sx={{ p: { xs: 2.5, sm: 3 } }}>
            <Message
              name={p.authorName}
              username={p.authorUsername}
              at={p.createdAt}
              body={p.body}
              editedAt={p.editedAt}
              onMention={user ? mention : undefined}
              onEdit={user?.id === p.authorId ? () => startEdit(p.id, p.body) : undefined}
              onDelete={user?.id === p.authorId || user?.isAdmin || user?.isModerator ? () => void remove(p.id) : undefined}
              onReport={user?.approved && user.id !== p.authorId ? () => setReporting({ kind: 'post', id: p.id }) : undefined}
              editor={editing === p.id ? <EditBox value={draft} onChange={setDraft} onSave={() => void saveEdit()} onCancel={() => setEditing(null)} busy={busy} label="Texto da resposta" /> : undefined}
            />
          </Paper>
        </Fragment>
      ))}

      {error && <Alert severity="error">{error}</Alert>}

      {current && (
        <Paper component="form" onSubmit={send} sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={1.5}>
            <MentionField
              placeholder={user ? 'Escreva sua resposta' : 'Entre para responder'}
              multiline
              minRows={3}
              value={reply}
              onChange={setReply}
              onFocus={() => !user && void requireLogin('Entre para responder no fórum.')}
              slotProps={{ htmlInput: { maxLength: 10000, 'aria-label': 'Resposta', id: 'forum-resposta' } }}
            />
            <Box>
              <Button type="submit" variant="contained" disabled={busy || !reply.trim()} endIcon={<Send width={16} height={16} />}>
                Responder
              </Button>
            </Box>
          </Stack>
        </Paper>
      )}
      <ReportDialog
        target={reporting}
        done={reportDone}
        onClose={() => {
          setReporting(null)
          setReportDone(false)
        }}
        onSent={() => setReportDone(true)}
      />
    </Stack>
  )
}

const REPORT_REASONS = ['Spam ou propaganda', 'Ofensa ou assédio', 'Conteúdo proibido ou golpe', 'Outro motivo']

/** Denúncia de uma mensagem: vai para a fila da moderação. */
function ReportDialog({ target, done, onClose, onSent }: { target: { kind: 'thread' | 'post'; id: string } | null; done: boolean; onClose: () => void; onSent: () => void }) {
  const [reason, setReason] = useState(REPORT_REASONS[0])
  const [extra, setExtra] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const send = async () => {
    if (!target) return
    setBusy(true)
    setErr(null)
    try {
      await backend.forum.report(target.kind, target.id, extra.trim() ? `${reason}: ${extra.trim()}` : reason)
      setExtra('')
      onSent()
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Não foi possível enviar a denúncia.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <Dialog open={!!target} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: 800 }}>{done ? 'Denúncia enviada' : 'Denunciar mensagem'}</DialogTitle>
      <DialogContent>
        {done ? (
          <Typography>Obrigado. A moderação vai ler a mensagem e apagar se ela quebrar as regras da comunidade.</Typography>
        ) : (
          <Stack spacing={1.5}>
            {err && <Alert severity="error">{err}</Alert>}
            <RadioGroup value={reason} onChange={(e) => setReason(e.target.value)}>
              {REPORT_REASONS.map((r) => (
                <FormControlLabel key={r} value={r} control={<Radio />} label={r} />
              ))}
            </RadioGroup>
            <TextField size="small" label="Quer explicar? (opcional)" value={extra} onChange={(e) => setExtra(e.target.value)} multiline minRows={2} slotProps={{ htmlInput: { maxLength: 300 } }} />
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>{done ? 'Fechar' : 'Cancelar'}</Button>
        {!done && (
          <Button variant="contained" disabled={busy} onClick={() => void send()}>
            Enviar denúncia
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}
