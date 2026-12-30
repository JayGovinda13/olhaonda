import { Alert, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router'
import { backend } from '../backend'
import { usePageMeta } from '../lib/meta'

/** Link "não quero mais receber" dos e-mails do OlhaOnda. Fora do índice (Layout) e sem anúncio. */
export default function UnsubscribePage() {
  usePageMeta({ title: 'Descadastrar e-mails · OlhaOnda', description: 'Pare de receber os e-mails do OlhaOnda.', path: '/descadastrar' })
  const [params] = useSearchParams()
  const token = params.get('t') ?? ''
  const valid = /^[0-9a-f-]{36}$/i.test(token)
  const [state, setState] = useState<'busy' | 'done' | 'invalid' | 'error'>(valid ? 'busy' : 'invalid')

  useEffect(() => {
    if (!valid) return
    backend.auth
      .emailUnsubscribe(token)
      .then((ok) => setState(ok ? 'done' : 'invalid'))
      .catch(() => setState('error'))
  }, [token, valid])

  return (
    <Paper sx={{ p: { xs: 3, sm: 5 }, maxWidth: 560, mx: 'auto', mt: 4, textAlign: 'center' }}>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 800 }}>
        E-mails do OlhaOnda
      </Typography>
      <Stack spacing={2} sx={{ mt: 2.5, alignItems: 'center' }}>
        {state === 'busy' && <CircularProgress size={28} />}
        {state === 'done' && (
          <Alert severity="success">
            Pronto, você não vai mais receber os nossos e-mails de lembrete. Sua conta continua ativa, e os avisos de onda no site seguem como estão.
          </Alert>
        )}
        {state === 'invalid' && <Alert severity="warning">Este link não vale mais. Se continuar recebendo e-mails, responda um deles pedindo para sair.</Alert>}
        {state === 'error' && <Alert severity="error">Não foi possível concluir agora. Tente abrir o link de novo em instantes.</Alert>}
        <Button component={RouterLink} to="/" variant="contained" sx={{ borderRadius: 99 }}>
          Ir para a previsão
        </Button>
      </Stack>
    </Paper>
  )
}
