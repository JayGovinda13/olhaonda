// oxlint-disable react/only-export-components -- arquivo só do build, sem fast refresh
/**
 * Pré-render do build de produção (usado pelo vite.config.ts, nunca vai para o navegador).
 *
 * O OlhaOnda é um site de uma página só: sem isto, todo endereço entrega o mesmo HTML vazio (<div id="root"></div>)
 * e o robô do AdSense/Google pode ver "tela sem conteúdo". Aqui cada página de conteúdo (artigos do guia, sobre,
 * regras, privacidade e o texto de cada pico) vira um HTML com o texto de verdade. No navegador, o React substitui
 * esse HTML pelo site completo assim que carrega: o conteúdo é o mesmo que o visitante vê.
 */
import { Box, CssBaseline, Link, Stack, ThemeProvider, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Link as RouterLink, Route, Routes, useParams } from 'react-router'
import { HomeAbout } from './components/home/HomeAbout'
import { HOME_META } from './content/home'
import { SpotAbout } from './components/SpotAbout'
import { GUIA } from './content/guia'
import { GUIA_CATEGORIAS } from './content/guiaCategorias'
import { STATE_NAMES, states } from './data/hierarchy'
import { SPOTS } from './data/spots'
import { recordSsrMeta, ssrMeta, type PageMeta } from './lib/meta'
export { robotsFor } from './lib/indexable'
import AboutPage from './pages/AboutPage'
import GuiaArtigoPage from './pages/GuiaArtigoPage'
import GuiaPage from './pages/GuiaPage'
import PrivacyPage from './pages/PrivacyPage'
import RulesPage from './pages/RulesPage'
import { theme } from './theme'

/** Home: apresentação, estados cobertos e os artigos do guia (o mapa e a escolha do pico carregam no navegador). */
function HomeStatic() {
  recordSsrMeta(HOME_META)
  return (
    <Stack spacing={3}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 30, md: 38 } }}>
        Previsão de ondas para surf e bodyboard
      </Typography>
      <HomeAbout />
      <Box component="section">
        <Typography variant="h5" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
          Onde temos previsão
        </Typography>
        <Typography sx={{ opacity: 0.88 }}>
          {states()
            .map((s) => `${s.name} (${s.count} picos)`)
            .join(', ')}
          .
        </Typography>
      </Box>
      <Box component="section">
        <Typography variant="h5" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
          Guia da previsão de ondas
        </Typography>
        {GUIA_CATEGORIAS.map((c) => (
          <Box key={c.key} sx={{ mb: 1.5 }}>
            <Typography variant="h6" component="h3" sx={{ fontWeight: 800 }}>
              <Link component={RouterLink} to={`/guia#${c.key}`} color="inherit">
                {c.title}
              </Link>
            </Typography>
            <Box component="ul" sx={{ pl: 3, m: 0 }}>
              {c.slugs.map((slug) => {
                const a = GUIA.find((x) => x.slug === slug)
                return (
                  a && (
                    <li key={a.slug}>
                      <Link component={RouterLink} to={`/guia/${a.slug}`} sx={{ fontWeight: 700 }}>
                        {a.title}
                      </Link>
                      : {a.description}
                    </li>
                  )
                )
              })}
            </Box>
          </Box>
        ))}
      </Box>
    </Stack>
  )
}

/** Texto fixo de cada pico (a previsão ao vivo carrega depois, no navegador). */
function PicoStatic({ id }: { id: string }) {
  const spot = SPOTS.find((s) => s.id === id)!
  // mesmos título e descrição da ForecastPage
  recordSsrMeta({
    title: `${spot.name} (${spot.city}) · Previsão de ondas · OlhaOnda`,
    description: `Previsão de ondas para ${spot.name}, ${spot.city}: altura, swell, período, força da onda, vento terral ou maral, maré no padrão da Marinha e tempo, hora a hora e para 14 dias.`,
    path: `/pico/${spot.id}`,
  })
  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 800 }}>
        Previsão de ondas: {spot.name}, {spot.city} ({STATE_NAMES[spot.state] ?? spot.state})
      </Typography>
      <Typography sx={{ opacity: 0.85 }}>
        Altura da onda na arrebentação, swell, período, direção, força da onda, vento terral ou maral, maré e tempo para {spot.name}, hora a hora e para
        os próximos 14 dias. A previsão é atualizada várias vezes ao dia a partir dos modelos ECMWF, Météo-France e NOAA.
      </Typography>
      <SpotAbout spot={spot} />
    </Stack>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box component="header" sx={{ px: { xs: 2, sm: 3 }, py: 2 }}>
        <Link component={RouterLink} to="/" sx={{ fontWeight: 800, fontSize: 22, textDecoration: 'none' }}>
          OlhaOnda
        </Link>
      </Box>
      <Box component="main" sx={{ flex: 1, maxWidth: 1200, width: '100%', mx: 'auto', py: { xs: 2, md: 4 }, px: { xs: 2, sm: 3 } }}>
        {children}
      </Box>
      <Box component="footer" sx={{ px: { xs: 2, sm: 3 }, py: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Link component={RouterLink} to="/" color="inherit">Previsão</Link>
        <Link component={RouterLink} to="/guia" color="inherit">Guia</Link>
        <Link component={RouterLink} to="/sobre" color="inherit">Sobre e contato</Link>
        <Link component={RouterLink} to="/regras" color="inherit">Regras</Link>
        <Link component={RouterLink} to="/privacidade" color="inherit">Privacidade</Link>
      </Box>
    </Box>
  )
}

/** Endereços pré-renderizados (a home é tratada à parte no vite.config.ts: o index.html também é a casca das outras telas). */
export const PATHS = [
  '/guia',
  ...GUIA.map((a) => `/guia/${a.slug}`),
  '/sobre',
  '/regras',
  '/privacidade',
  ...SPOTS.map((s) => `/pico/${s.id}`),
]

export function render(path: string): { html: string; meta: PageMeta } {
  recordSsrMeta(undefined)
  const html = renderToString(
    <ThemeProvider theme={theme} defaultMode="light">
      <CssBaseline />
      <MemoryRouter initialEntries={[path]}>
        <Shell>
          <Routes>
            <Route path="/" element={<HomeStatic />} />
            <Route path="/guia" element={<GuiaPage />} />
            <Route path="/guia/:slug" element={<GuiaArtigoPage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/regras" element={<RulesPage />} />
            <Route path="/privacidade" element={<PrivacyPage />} />
            <Route path="/pico/:id" element={<PicoRoute />} />
          </Routes>
        </Shell>
      </MemoryRouter>
    </ThemeProvider>,
  )
  if (!ssrMeta.current) throw new Error(`[prerender] ${path} não chamou usePageMeta`)
  return { html, meta: ssrMeta.current }
}

function PicoRoute() {
  return <PicoStatic id={useParams().id ?? ''} />
}
