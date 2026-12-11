import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Link, Skeleton, Stack, Typography } from '@mui/material'
import { useEffect, useState, type ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'
import { backend, LEVEL_LABEL, MODALITY_LABEL, type AdminAction, type AdminUserDetail, type Level, type Modality } from '../../backend'
import { ALL_SPOTS } from '../../data/spots'
import { timeAgo } from '../../lib/time'
import { alpha, brand } from '../../theme'

const ACTION: Record<AdminAction, string> = {
  liberou: 'reativou a conta',
  bloqueou: 'suspendeu a conta',
  editou: 'editou o perfil',
  apagou: 'apagou uma mensagem',
  dispensou: 'dispensou uma denúncia',
  promoveu: 'mudou o papel',
  removeu: 'removeu a conta',
}

const METHOD: Record<string, string> = { email: 'E-mail', google: 'Google', apple: 'Apple', facebook: 'Facebook' }

/** Data e hora no horário de Brasília, mais o "há quanto tempo". */
function when(iso: string | null | undefined, empty = '—') {
  if (!iso) return empty
  const d = new Date(iso)
  const abs = d.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  return `${abs} (${timeAgo(iso)})`
}

const brl = (cents: number) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box>
      <Typography sx={{ fontWeight: 800, mb: 0.75 }}>{title}</Typography>
      <Stack spacing={0.5}>{children}</Stack>
    </Box>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0, sm: 1.5 }}>
      <Typography variant="body2" sx={{ opacity: 0.6, width: { sm: 170 }, flexShrink: 0 }}>
        {label}
      </Typography>
      <Typography variant="body2" component="div" sx={{ overflowWrap: 'anywhere', fontWeight: 600 }}>
        {children}
      </Typography>
    </Stack>
  )
}

/** Ficha completa de uma pessoa, só para o administrador. Não mostra número de WhatsApp nem dados técnicos de push. */
export function UserDetailDialog({ userId, onClose }: { userId: string; onClose: () => void }) {
  const [data, setData] = useState<AdminUserDetail | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    backend.admin
      .userDetail(userId)
      .then((d) => alive && setData(d))
      .catch((e: unknown) => alive && setError(e instanceof Error ? e.message : 'Não foi possível carregar.'))
    return () => {
      alive = false
    }
  }, [userId])

  const d = data
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" scroll="paper">
      <DialogTitle sx={{ pb: 1 }}>
        {d ? d.name : 'Ficha da pessoa'}
        {d?.username ? <Box component="span" sx={{ opacity: 0.55, fontWeight: 600 }}> @{d.username}</Box> : null}
      </DialogTitle>
      <DialogContent dividers>
        {error && <Alert severity="error">{error}</Alert>}
        {!d && !error && <Skeleton variant="rounded" height={320} sx={{ borderRadius: '14px' }} />}
        {d && (
          <Stack spacing={2} divider={<Divider flexItem />}>
            <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75 }}>
              <Chip size="small" label={d.role === 'admin' ? 'Administrador' : d.role === 'moderator' ? 'Moderador' : d.approvedAt ? 'Conta ativa' : 'Conta suspensa'} sx={{ fontWeight: 700, bgcolor: alpha(brand.plum, 0.12) }} />
              <Chip size="small" color={d.emailConfirmedAt ? 'success' : 'warning'} variant="outlined" label={d.emailConfirmedAt ? 'E-mail confirmado' : 'E-mail não confirmado'} />
              {d.isPhotographer && <Chip size="small" variant="outlined" label={d.paymentsConnected ? 'Fotógrafo (Mercado Pago ligado)' : 'Fotógrafo'} />}
              {d.forum.reportsAgainst > 0 && <Chip size="small" color="error" variant="outlined" label={`${d.forum.reportsAgainst} ${d.forum.reportsAgainst === 1 ? 'denúncia recebida' : 'denúncias recebidas'}`} />}
            </Stack>

            <Section title="Conta">
              <Row label="E-mail">{d.email}</Row>
              <Row label="Cadastro">{when(d.createdAt)}</Row>
              <Row label="Última visita">{when([d.lastSeenAt, d.lastSignInAt].filter((x): x is string => !!x).sort().pop(), 'ainda não registrada')}</Row>
              <Row label="Último login">{when(d.lastSignInAt, 'nunca entrou depois do cadastro')}</Row>
              <Row label="E-mail confirmado em">{when(d.emailConfirmedAt, 'ainda não confirmou')}</Row>
              <Row label="Entra com">{d.signInMethods.length ? d.signInMethods.map((m) => METHOD[m] ?? m).join(', ') : '—'}</Row>
              <Row label="Aceite da política e regras">{d.termsAcceptedAt ? `${when(d.termsAcceptedAt)}${d.termsVersion ? ` · versão ${d.termsVersion}` : ''}` : 'sem registro'}</Row>
              {d.approvedBy && <Row label="Liberada por">{d.approvedBy}</Row>}
            </Section>

            <Section title="Perfil">
              <Row label="Cidade">{d.city || '—'}</Row>
              <Row label="Modalidade">{d.modality ? (MODALITY_LABEL[d.modality as Modality] ?? d.modality) : '—'}</Row>
              <Row label="Nível">{d.level ? (LEVEL_LABEL[d.level as Level] ?? d.level) : '—'}</Row>
              <Row label="Instagram">
                {d.instagram ? (
                  <Link href={`https://instagram.com/${d.instagram.replace(/^@/, '')}`} target="_blank" rel="noopener noreferrer">
                    @{d.instagram.replace(/^@/, '')}
                  </Link>
                ) : (
                  '—'
                )}
              </Row>
              {d.bio && <Row label="Sobre">{d.bio}</Row>}
            </Section>

            <Section title="De onde veio">
              {d.origin ? (
                <>
                  <Row label="Origem (utm_source)">{d.origin.source || '—'}</Row>
                  {d.origin.medium && <Row label="Meio (utm_medium)">{d.origin.medium}</Row>}
                  {d.origin.campaign && <Row label="Campanha">{d.origin.campaign}</Row>}
                  {d.origin.content && <Row label="Anúncio (utm_content)">{d.origin.content}</Row>}
                  {d.origin.term && <Row label="Termo (utm_term)">{d.origin.term}</Row>}
                  {d.origin.firstSeenAt && <Row label="Primeira visita">{when(d.origin.firstSeenAt)}</Row>}
                </>
              ) : (
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  Sem link de campanha: chegou direto, por busca ou por indicação.
                </Typography>
              )}
            </Section>

            <Section title="Fórum">
              <Row label="Tópicos e respostas">
                {d.forum.threads} {d.forum.threads === 1 ? 'tópico' : 'tópicos'} · {d.forum.posts} {d.forum.posts === 1 ? 'resposta' : 'respostas'}
              </Row>
              <Row label="Última mensagem">{when(d.forum.lastAt, 'nunca escreveu')}</Row>
              <Row label="Denúncias">
                fez {d.forum.reportsMade} · recebeu {d.forum.reportsAgainst}
              </Row>
              {d.forum.recent.length > 0 && (
                <Stack spacing={0.75} sx={{ pt: 0.5 }}>
                  {d.forum.recent.map((m) => (
                    <Box key={`${m.kind}-${m.id}`} sx={{ p: 1, borderRadius: '10px', bgcolor: alpha(brand.plum, 0.05) }}>
                      <Typography variant="caption" sx={{ opacity: 0.6 }}>
                        {m.kind === 'thread' ? 'Tópico' : 'Resposta'} · {timeAgo(m.createdAt)} ·{' '}
                        <Link component={RouterLink} to={`/forum/${m.threadId}`} onClick={onClose} sx={{ fontWeight: 700 }}>
                          abrir
                        </Link>
                      </Typography>
                      <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
                        {m.excerpt}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </Section>

            <Section title={`Picos favoritos (${d.favorites.length})`}>
              {d.favorites.length === 0 ? (
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  Nenhum pico favorito.
                </Typography>
              ) : (
                <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75 }}>
                  {d.favorites.map((f) => {
                    const spot = ALL_SPOTS.find((s) => s.id === f.spotId)
                    return <Chip key={f.spotId} size="small" variant="outlined" label={`${spot ? `${spot.name} · ${spot.city}` : f.spotId}${f.notify ? ' 🔔' : ''}`} />
                  })}
                </Stack>
              )}
            </Section>

            <Section title="Avisos">
              <Row label="Avisos recebidos no site">
                {d.alerts.notifications}
                {d.alerts.lastNotificationAt ? ` · último ${timeAgo(d.alerts.lastNotificationAt)}` : ''}
              </Row>
              <Row label="Avisos no navegador">{d.alerts.pushDevices ? `ligado em ${d.alerts.pushDevices} ${d.alerts.pushDevices === 1 ? 'aparelho' : 'aparelhos'}` : 'desligado'}</Row>
              <Row label="WhatsApp">{d.alerts.whatsapp ? (d.alerts.whatsapp.enabled ? 'ligado' : d.alerts.whatsapp.optedOutAt ? 'pediu para parar' : 'desligado') : 'não cadastrou'}</Row>
            </Section>

            {(d.isPhotographer || d.photos.ordersPaid > 0 || d.photos.sessions > 0) && (
              <Section title="Fotos">
                <Row label="Compras pagas">
                  {d.photos.ordersPaid} · {brl(d.photos.spentCents)}
                </Row>
                {(d.isPhotographer || d.photos.sessions > 0) && (
                  <>
                    <Row label="Sessões publicadas">{d.photos.sessions}</Row>
                    <Row label="Vendas pagas">{d.photos.salesPaid}</Row>
                  </>
                )}
              </Section>
            )}

            <Section title="Histórico da moderação com esta conta">
              {d.audit.length === 0 ? (
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  Nada registrado.
                </Typography>
              ) : (
                d.audit.map((a, i) => (
                  <Typography key={i} variant="body2" sx={{ opacity: 0.85 }}>
                    {timeAgo(a.at)} · {a.admin ?? 'conta removida'} {ACTION[a.action]}
                  </Typography>
                ))
              )}
            </Section>

            <Typography variant="caption" sx={{ opacity: 0.55 }}>
              Dados pessoais: use só para moderar e cuidar da comunidade. O número de WhatsApp e os dados de aparelho não aparecem aqui.
            </Typography>
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Fechar</Button>
      </DialogActions>
    </Dialog>
  )
}
