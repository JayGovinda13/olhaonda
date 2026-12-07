import { Link, Paper, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import { PICO_TEXTS } from '../content/picos'
import { STATE_NAMES } from '../data/hierarchy'
import type { Spot } from '../data/spots'
import { tidePortFor } from '../../supabase/functions/_shared/core/tidePorts.ts'

const NAMES = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste']
const norm = (d: number) => ((Math.round(d) % 360) + 360) % 360
const dirName = (d: number) => NAMES[Math.round(norm(d) / 45) % 8]
const KIND: Record<string, string> = { beach: 'uma praia', reef: 'um pico de recife', point: 'um pico de ponta' }

/**
 * Texto de apresentação de cada pico, montado a partir da posição e da orientação conferidas no mapa.
 * Serve de conteúdo próprio da página (o leitor e os buscadores veem mesmo antes da previsão carregar).
 */
export function SpotAbout({ spot }: { spot: Spot }) {
  const state = STATE_NAMES[spot.state] ?? spot.state
  const f = norm(spot.facing)
  const lo = norm(f - 40)
  const hi = norm(f + 40)
  const terral = norm(f + 180)
  const port = tidePortFor(spot)
  return (
    <Paper component="section" aria-labelledby="sobre-pico" sx={{ p: { xs: 2.5, sm: 3 } }}>
      <Typography id="sobre-pico" variant="h6" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
        Sobre {spot.name}
      </Typography>
      {PICO_TEXTS[spot.id]?.map((t) => (
        <Typography key={t} sx={{ opacity: 0.88, mb: 1.25 }}>
          {t}
        </Typography>
      ))}
      <Typography sx={{ opacity: 0.88, mb: 1.25 }}>
        {spot.name} é {KIND[spot.kind] ?? 'um pico'} em {spot.city}, {state}, voltada para o {dirName(f)} ({f}°).
        {spot.note ? ` ${spot.note}${/[.!?]$/.test(spot.note) ? '' : '.'}` : ''}
        {spot.sheltered ? ' É uma praia abrigada: só quebra com swell grande ou de direção favorável.' : ''}
      </Typography>
      <Typography sx={{ opacity: 0.88, mb: 1.25 }}>
        O swell entra de frente quando vem do {dirName(f)} ({f}°) e ainda entra bem entre {lo}° e {hi}° (do {dirName(lo)} ao {dirName(hi)}). Quanto mais aberto o ângulo, menos
        energia chega; vindo de trás da praia, não chega onda. O vento é terral (liso, bom para surfar) quando sopra do {dirName(terral)} ({terral}°) e maral (mexido) quando vem
        do {dirName(f)}. A maré mostrada usa como referência {port.name}, no padrão das tábuas da Marinha.
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.8 }}>
        Quer entender cada número da previsão? Leia{' '}
        <Link component={RouterLink} to="/guia/como-ler-a-previsao" sx={{ fontWeight: 700 }}>
          como ler a previsão
        </Link>{' '}
        e{' '}
        <Link component={RouterLink} to="/guia/altura-na-arrebentacao" sx={{ fontWeight: 700 }}>
          como calculamos a altura da onda no pico
        </Link>
        .
      </Typography>
    </Paper>
  )
}
