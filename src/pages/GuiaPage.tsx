import { Box, Button, Stack, Typography } from '@mui/material'
import { useEffect } from 'react'
import { Link as RouterLink, useLocation } from 'react-router'
import { ArtigoCard, CategoriaGlyph, CategoriaIcon } from '../components/guia/GuiaBits'
import { GUIA, type GuiaArticle } from '../content/guia'
import { categoriaDoArtigo, GUIA_CATEGORIAS, GUIA_DESTAQUES } from '../content/guiaCategorias'
import { usePageMeta } from '../lib/meta'
import { alpha, brand } from '../theme'

const bySlug = (slugs: string[]) => slugs.map((s) => GUIA.find((a) => a.slug === s)).filter((a): a is GuiaArticle => Boolean(a))

const GRID = { display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2, minmax(0,1fr))' }, gap: 1.5 } as const

/** Guia do OlhaOnda: artigos organizados por tema, com os de entrada em destaque. */
export default function GuiaPage() {
  usePageMeta({
    title: 'Guia da previsão de ondas · OlhaOnda',
    description:
      'Aprenda a ler a previsão de ondas e a surfar com mais segurança, do Sul ao Nordeste: swell, período, vento, maré, força da onda, frentes frias, temporadas por região, correntes de retorno, prancha, etiqueta e bodyboard.',
    path: '/guia',
  })

  // /guia#vento-e-mare (vindo da home): a página carrega depois da navegação, então rola até o tema aqui
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
  }, [hash])

  return (
    <Stack spacing={{ xs: 3, md: 4 }} sx={{ maxWidth: 960, mx: 'auto' }}>
      <Box>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 30, md: 40 } }}>
          Guia da previsão de ondas
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.85, maxWidth: 720 }}>
          {GUIA.length} artigos para ler a previsão com mais confiança e surfar com mais segurança, do Sul ao Nordeste. Escolha um tema ou comece pelos
          destaques.
        </Typography>
      </Box>

      {/* atalhos para os temas */}
      <Box component="nav" aria-label="Temas do guia" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {GUIA_CATEGORIAS.map((c) => (
          <Button
            key={c.key}
            href={`#${c.key}`}
            startIcon={<CategoriaGlyph k={c.key} />}
            sx={{
              borderRadius: 99,
              px: 1.75,
              minHeight: 40,
              bgcolor: 'background.paper',
              border: `1px solid ${alpha(brand.purple, 0.12)}`,
              fontWeight: 800,
              '&:hover': { bgcolor: alpha(brand.green, 0.12) },
            }}
          >
            {c.title}
            <Box component="span" sx={{ ml: 0.75, opacity: 0.6, fontWeight: 700 }}>
              {c.slugs.length}
            </Box>
          </Button>
        ))}
      </Box>

      {/* destaques */}
      <Box component="section" aria-labelledby="guia-comece">
        <Typography id="guia-comece" variant="h4" component="h2" sx={{ fontSize: { xs: 24, md: 28 }, mb: 1.5 }}>
          Comece por aqui
        </Typography>
        <Box sx={GRID}>
          {bySlug(GUIA_DESTAQUES).map((a) => (
            <ArtigoCard key={a.slug} a={a} tag={categoriaDoArtigo(a.slug)?.title} highlight />
          ))}
        </Box>
      </Box>

      {GUIA_CATEGORIAS.map((c) => (
        <Box key={c.key} component="section" id={c.key} aria-labelledby={`tema-${c.key}`} sx={{ scrollMarginTop: 80 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1.5 }}>
            <CategoriaIcon k={c.key} />
            <Box sx={{ minWidth: 0 }}>
              <Typography id={`tema-${c.key}`} variant="h4" component="h2" sx={{ fontSize: { xs: 22, md: 26 } }}>
                {c.title}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                {c.description}
              </Typography>
            </Box>
          </Stack>
          <Box sx={GRID}>
            {bySlug(c.slugs).map((a) => (
              <ArtigoCard key={a.slug} a={a} />
            ))}
          </Box>
        </Box>
      ))}

      <Box>
        <Button component={RouterLink} to="/" variant="contained" sx={{ borderRadius: 99 }}>
          Ver a previsão do meu pico
        </Button>
      </Box>
    </Stack>
  )
}
