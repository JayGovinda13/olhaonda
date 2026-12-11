import { Box, Button, ButtonBase, Paper, Stack, Typography } from '@mui/material'
import { ArrowRight } from 'iconoir-react'
import { Link as RouterLink } from 'react-router'
import { GUIA, type GuiaArticle } from '../content/guia'
import { usePageMeta } from '../lib/meta'
import { alpha, brand } from '../theme'

/** Guia do OlhaOnda: índice dos artigos sobre como ler a previsão de ondas. */
export default function GuiaPage() {
  usePageMeta({
    title: 'Guia da previsão de ondas · OlhaOnda',
    description: 'Aprenda a ler a previsão de ondas e a surfar com mais segurança: swell, período, vento, maré, força da onda, frentes frias, temporadas por região, correntes de retorno, prancha, etiqueta e bodyboard.',
    path: '/guia',
  })
  return (
    <Stack spacing={3} sx={{ maxWidth: 820, mx: 'auto' }}>
      <Box>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 30, md: 38 } }}>
          Guia da previsão de ondas
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.8 }}>
          Artigos para ler a previsão com mais confiança e surfar com mais segurança: o que são swell e período, como a altura da onda no pico é calculada,
          o que o vento e a maré mudam, de onde vêm os swells em cada região e época do ano, como escolher a prancha e a roupa, como lidar com correntes e
          como se comportar no pico, e uma parte só sobre bodyboard. Escritos para quem pega onda.
        </Typography>
      </Box>
      <Typography variant="h4" component="h2" sx={{ fontSize: { xs: 24, md: 30 } }}>
        Previsão e surf
      </Typography>
      <ArticleList articles={GUIA.filter((a) => !a.topic)} />
      <Box>
        <Typography variant="h4" component="h2" sx={{ fontSize: { xs: 24, md: 30 } }}>
          Bodyboard
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.8 }}>
          Que mar é bom para pegar onda deitado, como escolher a prancha e o pé de pato, os primeiros passos, os cuidados no shorebreak e na laje e a
          história do esporte.
        </Typography>
      </Box>
      <ArticleList articles={GUIA.filter((a) => a.topic === 'bodyboard')} />
      <Box>
        <Button component={RouterLink} to="/" variant="contained" sx={{ borderRadius: 99 }}>
          Ver a previsão do meu pico
        </Button>
      </Box>
    </Stack>
  )
}

function ArticleList({ articles }: { articles: GuiaArticle[] }) {
  return (
    <Stack spacing={1.5}>
      {articles.map((a) => (
        <Paper key={a.slug} component="article" sx={{ p: 0, overflow: 'hidden' }}>
          <ButtonBase
            component={RouterLink}
            to={`/guia/${a.slug}`}
            sx={{ display: 'flex', width: '100%', textAlign: 'left', alignItems: 'center', gap: 2, p: { xs: 2, sm: 2.5 }, '&:hover': { bgcolor: alpha(brand.plum, 0.05) } }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" component="h3" sx={{ fontWeight: 800 }}>
                {a.title}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.75, mt: 0.5 }}>
                {a.description}
              </Typography>
            </Box>
            <ArrowRight width={20} height={20} />
          </ButtonBase>
        </Paper>
      ))}
    </Stack>
  )
}
