import { Box, Button, Chip, Divider, Link, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router'
import { LogoMark } from '../components/Logo'
import { GUIA } from '../content/guia'
import { SPOT_ALIASES, SPOTS, type Spot } from '../data/spots'
import { usePageMeta } from '../lib/meta'

/** Picos mais procurados, um de cada canto do litoral. Só aparecem os que existem neste ambiente. */
const POPULAR_IDS = ['gua-pit-ilha', 'fln-joaquina', 'sqr-itauna', 'itc-tiririca', 'ipj-maracaipe']
const GUIA_LINKS = GUIA.filter((a) => !a.topic).slice(0, 3)

const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/**
 * Tenta adivinhar o pico de um endereço errado: "/joaquina", "/pico/Joaquina", "/maracaipe/"...
 * Confere id, apelidos antigos e o nome do pico sem acento.
 */
function guessSpot(pathname: string, spots: Spot[] = SPOTS): Spot | undefined {
  const parts = pathname.split('/').filter(Boolean)
  const last = fold(decodeURIComponent(parts[parts.length - 1] ?? ''))
  if (last.length < 3) return undefined
  const byId = (id: string) => spots.find((s) => s.id === id)
  return (
    byId(last) ??
    (SPOT_ALIASES[last] ? byId(SPOT_ALIASES[last]) : undefined) ??
    spots.find((s) => fold(s.name) === last) ??
    spots.find((s) => s.id.endsWith(`-${last}`))
  )
}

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
  const guess = guessSpot(pathname)
  const popular = POPULAR_IDS.map((id) => SPOTS.find((s) => s.id === id)).filter((s): s is Spot => !!s)

  return (
    <Paper sx={{ p: { xs: 3, sm: 5 }, maxWidth: 600, mx: 'auto', mt: 4, textAlign: 'center' }}>
      <LogoMark size={56} sx={{ mx: 'auto', display: 'block' }} />
      <Typography variant="overline" sx={{ display: 'block', mt: 2, fontWeight: 800, letterSpacing: 2, opacity: 0.6 }}>
        Erro 404
      </Typography>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 800 }}>
        Essa onda não quebrou aqui
      </Typography>
      <Typography sx={{ mt: 1.5, opacity: 0.8 }}>
        O endereço que você abriu não existe ou mudou de lugar. Dá uma olhada nos caminhos abaixo.
      </Typography>

      {guess && (
        <Box sx={{ mt: 3, p: 2, borderRadius: 3, bgcolor: 'action.hover' }}>
          <Typography sx={{ fontWeight: 700 }}>
            Procurando a previsão de{' '}
            <Link component={RouterLink} to={`/pico/${guess.id}`} sx={{ fontWeight: 800 }}>
              {guess.name}
            </Link>
            ?
          </Typography>
        </Box>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ justifyContent: 'center', mt: 3 }}>
        <Button component={RouterLink} to="/" variant="contained" sx={{ borderRadius: 99 }}>
          Ir para a previsão
        </Button>
        <Button component={RouterLink} to="/guia" variant="outlined" sx={{ borderRadius: 99 }}>
          Ler o guia
        </Button>
      </Stack>

      {popular.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Typography component="h2" sx={{ fontWeight: 800, mb: 1.5 }}>
            Picos mais procurados
          </Typography>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
            {popular.map((s) => (
              <Chip
                key={s.id}
                component={RouterLink}
                to={`/pico/${s.id}`}
                clickable
                label={`${s.name} · ${s.state}`}
                variant="outlined"
              />
            ))}
          </Stack>
        </>
      )}

      {GUIA_LINKS.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Typography component="h2" sx={{ fontWeight: 800, mb: 1 }}>
            Do guia
          </Typography>
          <Stack spacing={0.75}>
            {GUIA_LINKS.map((a) => (
              <Link key={a.slug} component={RouterLink} to={`/guia/${a.slug}`} sx={{ fontWeight: 600 }}>
                {a.title}
              </Link>
            ))}
          </Stack>
        </>
      )}
    </Paper>
  )
}
