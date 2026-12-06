import { Button, Link, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router'
import { usePageMeta } from '../lib/meta'

/**
 * Endereço que não existe. Antes ia direto para a home, o que o Google trata como "soft 404".
 * Fica fora do índice (o Layout marca noindex) e nunca tem anúncio.
 */
export default function NotFoundPage() {
  const { pathname } = useLocation()
  usePageMeta({
    title: 'Página não encontrada · OlhaOnda',
    description: 'Esta página do OlhaOnda não existe ou mudou de endereço.',
    path: pathname,
  })
  return (
    <Paper sx={{ p: { xs: 3, sm: 5 }, maxWidth: 560, mx: 'auto', mt: 4, textAlign: 'center' }}>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 800 }}>
        Página não encontrada
      </Typography>
      <Typography sx={{ mt: 1.5, opacity: 0.8 }}>
        Este endereço não existe ou mudou. Escolha o seu pico na previsão ou leia o{' '}
        <Link component={RouterLink} to="/guia" sx={{ fontWeight: 700 }}>
          guia da previsão de ondas
        </Link>
        .
      </Typography>
      <Stack direction="row" sx={{ justifyContent: 'center', mt: 3 }}>
        <Button component={RouterLink} to="/" variant="contained" sx={{ borderRadius: 99 }}>
          Ir para a previsão
        </Button>
      </Stack>
    </Paper>
  )
}
