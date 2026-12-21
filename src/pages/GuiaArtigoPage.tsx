import { Box, Button, Link, Paper, Stack, Typography } from '@mui/material'
import { Fragment } from 'react'
import { Link as RouterLink, useParams } from 'react-router'
import { AdSlot } from '../components/AdSlot'
import { dataPorExtenso, GUIA } from '../content/guia'
import { categoriaDoArtigo } from '../content/guiaCategorias'
import { SPOTS } from '../data/spots'
import { useAdsenseWhenReady } from '../lib/adsense'
import { usePageMeta } from '../lib/meta'
import NotFoundPage from './NotFoundPage'

/** Um artigo do guia. Texto próprio; os anúncios (quando há) entram entre as seções, nunca antes do conteúdo. */
export default function GuiaArtigoPage() {
  const { slug = '' } = useParams()
  const article = GUIA.find((a) => a.slug === slug)
  usePageMeta({
    title: article ? `${article.title} · OlhaOnda` : 'Guia · OlhaOnda',
    description: article?.description ?? 'Guia da previsão de ondas do OlhaOnda.',
    path: `/guia/${slug}`,
  })
  useAdsenseWhenReady(Boolean(article))
  if (!article) return <NotFoundPage />
  const tema = categoriaDoArtigo(article.slug)
  const picos = (article.picos ?? []).flatMap((id) => SPOTS.filter((s) => s.id === id))

  return (
    <Stack spacing={2} sx={{ maxWidth: 820, mx: 'auto' }}>
      <Box>
        <Link component={RouterLink} to="/guia" variant="body2" sx={{ fontWeight: 700 }}>
          ← Guia da previsão de ondas
        </Link>
        {tema && (
          <>
            {' · '}
            <Link component={RouterLink} to={`/guia#${tema.key}`} variant="body2" sx={{ fontWeight: 700 }}>
              {tema.title}
            </Link>
          </>
        )}
      </Box>
      <Paper component="article" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 28, md: 36 }, mb: 1, overflowWrap: 'anywhere' }}>
          {article.title}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.7, mb: 2 }}>
          Por Equipe OlhaOnda · publicado em <time dateTime={article.published}>{dataPorExtenso(article.published)}</time>
          {article.updated && article.updated !== article.published && (
            <>
              {' · atualizado em '}
              <time dateTime={article.updated}>{dataPorExtenso(article.updated)}</time>
            </>
          )}
        </Typography>
        <Typography sx={{ fontSize: 18, opacity: 0.88, mb: 3 }}>{article.intro}</Typography>
        <Stack spacing={3}>
          {article.sections.map((s, i) => (
            <Fragment key={s.h}>
              <Box component="section" sx={{ '& p': { mb: 1.5 }, '& ul': { pl: 3, m: 0 }, '& li': { mb: 0.75 } }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
                  {s.h}
                </Typography>
                {s.p?.map((t) => (
                  <Typography key={t} sx={{ opacity: 0.9 }}>
                    {t}
                  </Typography>
                ))}
                {s.list && (
                  <Typography component="ul" sx={{ opacity: 0.9 }}>
                    {s.list.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </Typography>
                )}
              </Box>
              {i === 1 && article.sections.length > 3 && <AdSlot format="inline" seed={i} />}
            </Fragment>
          ))}
        </Stack>
      </Paper>
      {picos.length > 0 && (
        <Paper sx={{ p: { xs: 2.5, sm: 3 } }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
            Previsão dos picos citados
          </Typography>
          <Stack component="ul" sx={{ pl: 3, mt: 1, mb: 0 }} spacing={0.5}>
            {picos.map((p) => (
              <li key={p.id}>
                <Link component={RouterLink} to={`/pico/${p.id}`} sx={{ fontWeight: 700 }}>
                  {p.name}
                </Link>{' '}
                · {p.city} ({p.state})
              </li>
            ))}
          </Stack>
        </Paper>
      )}
      <Paper sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
          Para ler em seguida
        </Typography>
        <Stack component="ul" sx={{ pl: 3, mt: 1, mb: 0 }} spacing={0.5}>
          {article.related.map((r) => {
            const rel = GUIA.find((a) => a.slug === r)
            return (
              rel && (
                <li key={r}>
                  <Link component={RouterLink} to={`/guia/${r}`} sx={{ fontWeight: 700 }}>
                    {rel.title}
                  </Link>
                </li>
              )
            )
          })}
        </Stack>
        <Button component={RouterLink} to="/" variant="contained" sx={{ mt: 2, borderRadius: 99 }}>
          Ver a previsão do meu pico
        </Button>
      </Paper>
    </Stack>
  )
}
