import { Box, Button, ButtonBase, Paper, Stack, Typography } from '@mui/material'
import { ArrowRight } from 'iconoir-react'
import { Link as RouterLink } from 'react-router'
import { GUIA } from '../../content/guia'
import { GUIA_CATEGORIAS, GUIA_DESTAQUES } from '../../content/guiaCategorias'
import { alpha, brand } from '../../theme'
import { CategoriaIcon } from '../guia/GuiaBits'

/** Caminho da home para o guia: os temas (cada um abre a sua parte da página do guia) e os artigos de entrada. */
export function HomeGuia() {
  const destaques = GUIA_DESTAQUES.map((s) => GUIA.find((a) => a.slug === s)).filter((a) => a !== undefined)
  return (
    <Paper component="section" aria-labelledby="home-guia" sx={{ p: { xs: 2.5, sm: 3.5 } }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-end' }, mb: 2 }}>
        <Box>
          <Typography variant="caption" sx={{ fontWeight: 800, color: brand.plum, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Guia OlhaOnda · {GUIA.length} artigos
          </Typography>
          <Typography id="home-guia" variant="h5" component="h2" sx={{ fontWeight: 800 }}>
            Aprenda a ler o mar
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5, maxWidth: 560 }}>
            Swell, vento, maré, segurança e equipamento, do Sul ao Nordeste. Escolha um tema:
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/guia"
          variant="contained"
          endIcon={<ArrowRight width={16} height={16} />}
          sx={{ borderRadius: 99, fontWeight: 800, alignSelf: { xs: 'flex-start', sm: 'auto' }, whiteSpace: 'nowrap' }}
        >
          Ver o guia
        </Button>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0,1fr))', md: 'repeat(3, minmax(0,1fr))' }, gap: 1 }}>
        {GUIA_CATEGORIAS.map((c) => (
          <ButtonBase
            key={c.key}
            component={RouterLink}
            to={`/guia#${c.key}`}
            sx={{
              display: 'flex',
              justifyContent: 'flex-start',
              gap: 1.25,
              textAlign: 'left',
              p: 1.25,
              minHeight: 64,
              borderRadius: '14px',
              border: `1px solid ${alpha(brand.purple, 0.1)}`,
              '&:hover': { bgcolor: alpha(brand.green, 0.1) },
            }}
          >
            <CategoriaIcon k={c.key} size={36} />
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 800, fontSize: { xs: 14, sm: 15 }, lineHeight: 1.2 }}>{c.title}</Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                {c.slugs.length} {c.slugs.length === 1 ? 'artigo' : 'artigos'}
              </Typography>
            </Box>
          </ButtonBase>
        ))}
      </Box>

      <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, mt: 2.5, mb: 0.75 }}>
        Comece por aqui
      </Typography>
      <Stack component="ul" spacing={0.25} sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {destaques.map((a) => (
          <li key={a.slug}>
            <ButtonBase
              component={RouterLink}
              to={`/guia/${a.slug}`}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 1,
                width: '100%',
                textAlign: 'left',
                py: 1,
                px: 1,
                minHeight: 44,
                borderRadius: '10px',
                fontWeight: 700,
                '&:hover': { bgcolor: alpha(brand.plum, 0.06) },
              }}
            >
              <span>{a.title}</span>
              <ArrowRight width={16} height={16} color={brand.plum} style={{ flexShrink: 0 }} />
            </ButtonBase>
          </li>
        ))}
      </Stack>
    </Paper>
  )
}
