import { Link, Paper, Typography } from '@mui/material'
import { Fragment } from 'react'
import { Link as RouterLink } from 'react-router'
import { hasPicoText } from '../../content/picos'
import { SPOTS } from '../../data/spots'

/** Texto de apresentação da home (também vai no HTML pré-renderizado da página inicial). */
export function HomeAbout() {
  const picos = SPOTS.filter((s) => hasPicoText(s.id))
  return (
    <Paper component="section" aria-labelledby="home-sobre" sx={{ p: { xs: 2.5, sm: 3.5 } }}>
      <Typography id="home-sobre" variant="h5" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
        A previsão da onda no seu pico
      </Typography>
      <Typography sx={{ opacity: 0.88, mb: 1.5 }}>
        O OlhaOnda é uma previsão de ondas feita para surfistas e bodyboarders do litoral brasileiro. Em vez de mostrar só a altura do mar aberto, ele leva o
        swell até cada pico, considerando para onde a praia olha e o período das ondas, e mostra o tamanho que a onda deve ter quando quebra, hora a hora e para até 14
        dias. A página de cada pico traz também o vento terral ou maral, a maré no padrão da Marinha, o tempo, a fase da lua e a força da onda em quilojoules.
      </Typography>
      <Typography sx={{ opacity: 0.88, mb: 1.5 }}>
        Escolha o estado, a cidade e a praia acima, ou toque em &quot;Perto de mim&quot; para ver os picos num raio de 10 km. Os dados vêm dos modelos de onda ECMWF
        WAM, Météo-France MFWAM e NOAA GFS-Wave, combinados pela Open-Meteo. Toda previsão é uma estimativa: confira o mar antes de entrar.
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.85 }}>
        Para entender cada número, leia o{' '}
        <Link component={RouterLink} to="/guia" sx={{ fontWeight: 700 }}>
          guia da previsão de ondas
        </Link>
        : como ler o swell, o período e a direção, como a altura no pico é calculada e o que o vento e a maré mudam.
      </Typography>
      {picos.length > 0 && (
        <Typography variant="body2" sx={{ opacity: 0.85, mt: 1.5 }}>
          Picos com guia local (como é a onda, o melhor swell, o vento, o crowd e os cuidados):{' '}
          {picos.map((s, i) => (
            <Fragment key={s.id}>
              {i > 0 && ', '}
              <Link component={RouterLink} to={`/pico/${s.id}`} sx={{ fontWeight: 700 }}>
                {s.name}
              </Link>{' '}
              ({s.city})
            </Fragment>
          ))}
          .
        </Typography>
      )}
    </Paper>
  )
}
