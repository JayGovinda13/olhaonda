import { Box, Link, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import { usePageMeta } from '../lib/meta'

const CONTACT = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'contato@olhaonda.com'

const RULES: { h: string; p: string }[] = [
  { h: 'Respeito em primeiro lugar', p: 'Converse sobre o mar como quem divide a onda: sem ofensas, xingamentos, preconceito, ameaças ou perseguição a outras pessoas. Discordar tudo bem; atacar não.' },
  { h: 'Localismo', p: 'Dê dicas de pico sem expor ninguém. Não publique endereços de casas, placas de carro, fotos de pessoas sem autorização nem convite a confusão.' },
  { h: 'Sem spam nem propaganda disfarçada', p: 'Não é permitido repetir a mesma mensagem, postar links sem relação com o assunto ou divulgar produtos e serviços fora da categoria Classificados. Contas que fazem isso são removidas.' },
  { h: 'Classificados com responsabilidade', p: 'Anuncie só o que você pode vender, com preço e descrição claros. O OlhaOnda não participa das negociações nem garante a compra ou a venda; combine tudo em lugar seguro.' },
  { h: 'Conteúdo seu e de terceiros', p: 'Escreva o que é seu. Não copie textos, fotos ou vídeos de outras pessoas sem permissão. Ao publicar, você autoriza o OlhaOnda a exibir o que escreveu no fórum.' },
  { h: 'Segurança no mar', p: 'A previsão é uma estimativa. Ninguém aqui substitui o seu olhar na praia: confira o mar e respeite os seus limites antes de entrar.' },
  { h: 'Conteúdo proibido', p: 'Nada de conteúdo sexual, violento, ilegal, enganoso, dados pessoais de terceiros ou golpes. Esse tipo de mensagem é apagado e a conta pode ser removida na hora.' },
]

/** Regras da comunidade (fórum aberto): base da moderação. */
export default function RulesPage() {
  usePageMeta({
    title: 'Regras da comunidade · OlhaOnda',
    description: 'As regras de convivência do fórum do OlhaOnda: respeito, sem spam, classificados com responsabilidade e como a moderação funciona.',
    path: '/regras',
  })
  return (
    <Stack spacing={2.5} sx={{ maxWidth: 820, mx: 'auto' }}>
      <Box>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 30, md: 38 } }}>
          Regras da comunidade
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.8 }}>
          O fórum do OlhaOnda é para quem pega onda trocar informação de pico, de condição do mar e de equipamento. Para continuar bom para todo mundo, valem estas regras.
        </Typography>
      </Box>
      <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Stack spacing={2.5}>
          {RULES.map((r, i) => (
            <Box key={r.h} component="section">
              <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
                {i + 1}. {r.h}
              </Typography>
              <Typography sx={{ opacity: 0.88, mt: 0.5 }}>{r.p}</Typography>
            </Box>
          ))}
        </Stack>
      </Paper>
      <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
          Como a moderação funciona
        </Typography>
        <Typography sx={{ opacity: 0.88, mt: 0.5 }}>
          Qualquer pessoa com conta pode denunciar uma mensagem pelo botão de alerta (triângulo) na mensagem. A moderação lê a denúncia, apaga a mensagem se ela quebrar as regras e, em caso de
          repetição ou gravidade, suspende ou remove a conta. Há um limite de mensagens por minuto para evitar spam. Quem for suspenso e achar que foi engano pode escrever para{' '}
          <Link href={`mailto:${CONTACT}`}>{CONTACT}</Link>.
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mt: 1.5 }}>
          Dados pessoais e cookies: veja a{' '}
          <Link component={RouterLink} to="/privacidade">
            política de privacidade
          </Link>
          .
        </Typography>
      </Paper>
    </Stack>
  )
}
