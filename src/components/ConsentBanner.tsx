import { Box, Button, Link, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router'
import { ADS_ENABLED } from '../config/ads'
import { PIXEL_ENABLED } from '../config/pixel'
import { adsAllowed } from '../lib/adsense'
import { consentStore, useConsent, useMetaInformed, type Consent } from '../lib/consent'
import { pixel } from '../lib/pixel'
import { brand } from '../theme'

/**
 * Aviso de cookies (LGPD). Aparece quando há o que escolher e o visitante ainda não escolheu:
 * anúncios do Google (só nas páginas com anúncio) ou o Pixel da Meta (em todas as páginas).
 * Nenhum script de anúncio ou de medição de terceiros carrega antes da escolha.
 */
export function ConsentBanner() {
  const consent = useConsent()
  const { pathname } = useLocation()
  // o AdSense em si é carregado pela própria página (useAdsenseWhenReady), só depois que o conteúdo aparece
  const adPage = adsAllowed(pathname)
  const metaInformed = useMetaInformed()
  const askAds = ADS_ENABLED && adPage && !consent
  // quem aceitou só os anúncios, antes de o Pixel existir, é perguntado de novo
  const askMeta = PIXEL_ENABLED && (!consent || (consent === 'granted' && !metaInformed))
  if (!askAds && !askMeta) return null

  const choose = (v: Exclude<Consent, null>) => {
    // se o AdSense já carregou (mudança de escolha), recarrega para valer a nova opção
    const loaded = Boolean((window as unknown as { adsbygoogle?: { loaded?: boolean } }).adsbygoogle?.loaded)
    consentStore.set(v, PIXEL_ENABLED)
    // recusar depois de aceitar: recarregar tira o script do Pixel da página
    if (loaded || (v !== 'granted' && pixel?.loaded())) location.reload()
  }

  const title = !PIXEL_ENABLED || ADS_ENABLED ? 'Cookies e anúncios' : 'Cookies'
  const text = !PIXEL_ENABLED
    ? 'O OlhaOnda é gratuito graças aos anúncios do Google, que usam cookies. Você escolhe se eles podem ser personalizados.'
    : ADS_ENABLED
      ? 'O OlhaOnda é gratuito graças aos anúncios do Google. Também usamos o Pixel da Meta (Facebook e Instagram) para medir nossas campanhas. Os dois usam cookies. Se você recusar, o Pixel não é carregado e os anúncios não são personalizados.'
      : 'Usamos o Pixel da Meta (Facebook e Instagram), que usa cookies, para medir nossas campanhas. Ele só é carregado se você aceitar.'

  return (
    <Paper
      role="dialog"
      aria-label={title}
      sx={{
        position: 'fixed',
        left: '50%',
        bottom: 16,
        transform: 'translateX(-50%)',
        width: 'min(720px, calc(100% - 32px))',
        p: { xs: 2, sm: 2.5 },
        zIndex: 30,
        bgcolor: 'var(--oo-paper-solid)',
        backdropFilter: 'none',
        boxShadow: '0 12px 40px var(--oo-shadow)',
      }}
    >
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 800 }}>{title}</Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {text}{' '}
            <Link component={RouterLink} to="/privacidade" color="secondary" sx={{ fontWeight: 700 }}>
              Política de privacidade
            </Link>
          </Typography>
        </Box>
        <Stack direction={{ xs: 'column-reverse', sm: 'row' }} spacing={1} sx={{ flexShrink: 0 }}>
          <Button variant="outlined" onClick={() => choose('denied')} sx={{ borderRadius: 99 }}>
            {PIXEL_ENABLED ? 'Recusar' : 'Só não personalizados'}
          </Button>
          <Button
            variant="contained"
            onClick={() => choose('granted')}
            sx={{ borderRadius: 99, bgcolor: brand.purple }}
          >
            Aceitar
          </Button>
        </Stack>
      </Stack>
    </Paper>
  )
}
