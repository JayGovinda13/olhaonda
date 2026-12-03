import { Box, Button, Paper, Skeleton, Stack, Typography } from '@mui/material'
import { Lock } from 'iconoir-react'
import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'
import { useAuth } from '../../auth/context'
import { alpha, brand } from '../../theme'

/** Fórum, favoritos e avisos: para quem tem conta ativa. Visitante entra ou cria a conta; conta suspensa vê o aviso. */
export function AccessGate({ children }: { children: ReactNode }) {
  const { user, ready, requireLogin } = useAuth()
  if (!ready) return <Skeleton variant="rounded" height={220} sx={{ borderRadius: '18px' }} />
  if (user?.approved) return <>{children}</>

  return (
    <Paper sx={{ p: { xs: 3, sm: 5 }, maxWidth: 560, mx: 'auto', textAlign: 'center' }}>
      <Box sx={{ width: 52, height: 52, mx: 'auto', borderRadius: '16px', display: 'grid', placeItems: 'center', bgcolor: alpha(brand.plum, 0.12), color: brand.plum }}>
        <Lock width={26} height={26} />
      </Box>
      <Typography variant="h5" component="h1" sx={{ mt: 2, fontWeight: 800 }}>
        {user ? 'Sua conta está suspensa' : 'Entre para usar o fórum e os avisos'}
      </Typography>
      <Typography sx={{ mt: 1.5, opacity: 0.8 }}>
        {user
          ? 'A moderação suspendeu o acesso desta conta ao fórum e aos avisos. Se você acha que foi engano, escreva para contato@olhaonda.com. A previsão continua aberta.'
          : 'Crie uma conta grátis para participar do fórum de cada pico, favoritar suas praias e receber aviso quando a previsão bater com o que você gosta. A previsão continua aberta para todo mundo.'}
      </Typography>
      <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', mt: 3 }}>
        {user ? (
          <Button component={RouterLink} to="/" variant="contained">
            Ver a previsão
          </Button>
        ) : (
          <>
            <Button component={RouterLink} to="/cadastro" variant="contained">
              Criar conta grátis
            </Button>
            <Button onClick={() => void requireLogin('Entre para acessar o fórum e os avisos.')}>Já tenho conta</Button>
          </>
        )}
      </Stack>
    </Paper>
  )
}
