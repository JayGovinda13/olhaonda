import { Alert, Box, Container, Link, Skeleton, Stack, Typography } from '@mui/material'
import { Suspense, useEffect, useLayoutEffect } from 'react'
import { Link as RouterLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { backend } from '../backend'
import { APP_ENV, FEATURES, HAS_COMMUNITY } from '../config/env'
import { ConsentBanner } from '../components/ConsentBanner'
import { Header } from '../components/Header'
import { adsAllowed, adsenseIsLoaded } from '../lib/adsense'
import { trackPageView } from '../lib/analytics'
import { usePixelPageView } from '../lib/pixel'
import { LogoMark } from '../components/Logo'
import { CommunityEffects } from './CommunityEffects'

/** Só estas páginas têm conteúdo próprio para os buscadores; o resto (conta, fórum fechado, admin, avisos) fica fora do índice. */
const INDEXABLE = /^\/($|forum(\/[^/]+)?\/?$|pico\/[^/]+(\/forum)?\/?$|guia(\/[^/]+)?\/?$|sobre\/?$|regras\/?$|privacidade\/?$)/

export function Layout() {
  const { pathname } = useLocation()
  // O script do AdSense não sai da página numa troca de tela sem recarregar: anúncios automáticos (âncora, vinheta)
  // continuariam aparecendo na home, no guia, em erros... Ao sair de uma página com anúncio, carrega a nova tela do zero.
  useLayoutEffect(() => {
    if (adsenseIsLoaded() && !adsAllowed(pathname)) window.location.reload()
  }, [pathname])
  useEffect(() => trackPageView(pathname), [pathname])
  usePixelPageView(pathname)
  useEffect(() => {
    let m = document.head.querySelector<HTMLMetaElement>('meta[name="robots"][data-oo]')
    if (INDEXABLE.test(pathname)) {
      m?.remove()
      return
    }
    if (!m) {
      m = document.createElement('meta')
      m.name = 'robots'
      m.dataset.oo = '1'
      document.head.appendChild(m)
    }
    m.content = 'noindex, nofollow'
  }, [pathname])
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {APP_ENV !== 'production' && (
        <Box
          role="note"
          sx={{
            bgcolor: APP_ENV === 'staging' ? '#7A2E6E' : '#0F4C3A',
            color: '#F5E6D3',
            textAlign: 'center',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '.08em',
            py: 0.5,
          }}
        >
          {APP_ENV === 'staging' ? 'STAGING · ambiente de testes, pagamentos de teste' : 'DESENVOLVIMENTO · local'}
        </Box>
      )}
      <Header />
      {HAS_COMMUNITY && backend.mode === 'demo' && (
        <Alert severity="info" sx={{ borderRadius: 0, py: 0, justifyContent: 'center', '& .MuiAlert-message': { fontSize: 13 } }}>
          Modo demonstração: fórum e fotos guardam dados só neste navegador.
        </Alert>
      )}
      <Container component="main" maxWidth="lg" sx={{ flex: 1, py: { xs: 2, md: 4 }, px: { xs: 2, sm: 3 } }}>
        <Suspense
          fallback={
            <Stack spacing={2}>
              <Skeleton variant="rounded" height={120} sx={{ borderRadius: '18px' }} />
              <Skeleton variant="rounded" height={320} sx={{ borderRadius: '18px' }} />
            </Stack>
          }
        >
          <Outlet />
        </Suspense>
      </Container>

      <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ py: 3, px: { xs: 2, sm: 3 }, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <LogoMark size={22} />
          <Typography variant="body2" sx={{ opacity: 0.7, flex: 1, minWidth: 240 }}>
            Previsão de ondas para o litoral brasileiro. Dados:{' '}
            <Link href="https://open-meteo.com/" target="_blank" rel="noopener" color="inherit">
              Open-Meteo
            </Link>{' '}
            (ECMWF WAM, Météo-France MFWAM, NOAA GFS-Wave), CC BY 4.0.
          </Typography>
          <Stack direction="row" sx={{ columnGap: 2, rowGap: 0, flexWrap: 'wrap', '& a': { py: 1, display: 'inline-block' } }}>
            {FEATURES.forum && (
              <Link component={RouterLink} to="/forum" color="inherit" variant="body2">
                Fórum
              </Link>
            )}
            {FEATURES.photos && (
              <Link component={RouterLink} to="/fotos/vender" color="inherit" variant="body2">
                Venda suas fotos
              </Link>
            )}
            <Link href="https://www.instagram.com/olhaonda_/" target="_blank" rel="noopener" color="inherit" variant="body2">
              Instagram
            </Link>
            <Link component={RouterLink} to="/guia" color="inherit" variant="body2">
              Guia
            </Link>
            <Link component={RouterLink} to="/sobre" color="inherit" variant="body2">
              Sobre e contato
            </Link>
            <Link href="mailto:anuncie@olhaonda.com" color="inherit" variant="body2">
              Anuncie
            </Link>
            <Link component={RouterLink} to="/regras" color="inherit" variant="body2">
              Regras
            </Link>
            <Link component={RouterLink} to="/privacidade" color="inherit" variant="body2">
              Privacidade
            </Link>
          </Stack>
        </Container>
      </Box>
      {HAS_COMMUNITY && <CommunityEffects />}
      <ConsentBanner />
      {/* nova página começa do topo; voltar restaura a rolagem anterior */}
      <ScrollRestoration />
    </Box>
  )
}
