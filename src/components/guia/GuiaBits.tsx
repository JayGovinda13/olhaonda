import { Box, ButtonBase, Paper, Typography } from '@mui/material'
import { ArrowRight, GraduationCap, Map, ShieldCheck, SeaWaves, Wind, StatsReport } from 'iconoir-react'
import type { ComponentType, SVGProps } from 'react'
import { Link as RouterLink } from 'react-router'
import type { GuiaArticle } from '../../content/guia'
import type { GuiaCategoriaKey } from '../../content/guiaCategorias'
import { alpha, brand } from '../../theme'

type Icon = ComponentType<SVGProps<SVGSVGElement> & { width?: number; height?: number }>

const CATEGORIA_ICON: Record<GuiaCategoriaKey, Icon> = {
  'ler-a-previsao': StatsReport,
  'vento-e-mare': Wind,
  'swell-pelo-brasil': Map,
  seguranca: ShieldCheck,
  iniciantes: GraduationCap,
  bodyboard: SeaWaves,
}

/** Só o ícone do tema (para botões). */
export function CategoriaGlyph({ k, size = 18 }: { k: GuiaCategoriaKey; size?: number }) {
  const I = CATEGORIA_ICON[k]
  return <I width={size} height={size} />
}

/** Ícone do tema num círculo verde-escuro, como o selo da home. */
export function CategoriaIcon({ k, size = 44 }: { k: GuiaCategoriaKey; size?: number }) {
  const I = CATEGORIA_ICON[k]
  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 99,
        display: 'grid',
        placeItems: 'center',
        bgcolor: brand.deepGreen,
        color: brand.sand,
      }}
    >
      <I width={Math.round(size * 0.5)} height={Math.round(size * 0.5)} />
    </Box>
  )
}

/** Cartão de um artigo do guia. `tag`: nome do tema, mostrado acima do título (nos destaques). */
export function ArtigoCard({ a, tag, highlight }: { a: GuiaArticle; tag?: string; highlight?: boolean }) {
  return (
    <Paper
      component="article"
      sx={{
        p: 0,
        overflow: 'hidden',
        height: '100%',
        ...(highlight && { border: `1.5px solid ${alpha(brand.green, 0.55)}` }),
      }}
    >
      <ButtonBase
        component={RouterLink}
        to={`/guia/${a.slug}`}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          width: '100%',
          height: '100%',
          textAlign: 'left',
          p: { xs: 2, sm: 2.5 },
          '&:hover': { bgcolor: alpha(brand.plum, 0.05) },
          '&:hover .ler': { gap: 1 },
        }}
      >
        {tag && (
          <Typography variant="caption" sx={{ fontWeight: 800, color: brand.plum, textTransform: 'uppercase', letterSpacing: 0.6, mb: 0.5 }}>
            {tag}
          </Typography>
        )}
        <Typography variant="h6" component="h3" sx={{ fontWeight: 800, lineHeight: 1.25, fontSize: { xs: 17, sm: 18 } }}>
          {a.title}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.75, mt: 0.75, flex: 1 }}>
          {a.description}
        </Typography>
        <Box
          className="ler"
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1.5, fontWeight: 800, fontSize: 14, color: brand.deepGreen, transition: 'gap .15s' }}
        >
          Ler artigo <ArrowRight width={16} height={16} />
        </Box>
      </ButtonBase>
    </Paper>
  )
}
