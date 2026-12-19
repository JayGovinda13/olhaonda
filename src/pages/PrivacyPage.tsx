import { Box, Button, Link, Paper, Stack, Typography } from '@mui/material'
import { type ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'
import { ADS_ENABLED } from '../config/ads'
import { PIXEL_ENABLED } from '../config/pixel'
import { FEATURES, HAS_COMMUNITY } from '../config/env'
import { consentStore, useConsent } from '../lib/consent'
import { usePageMeta } from '../lib/meta'

const CONTACT = (import.meta.env.VITE_PRIVACY_CONTACT as string | undefined) ?? 'privacidade@olhaonda.com'
const UPDATED = '11 de dezembro de 2026'
// Quem responde pelos dados (controlador). Preencha com o nome e o CNPJ/CPF reais antes de publicar.
const CONTROLLER = (import.meta.env.VITE_PRIVACY_CONTROLLER as string | undefined) ?? 'OlhaOnda'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section" sx={{ '& p': { mb: 1.5 }, '& ul': { pl: 3, mb: 1.5 }, '& li': { mb: 0.5 } }}>
      <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Typography component="div" variant="body1" sx={{ opacity: 0.85 }}>
        {children}
      </Typography>
    </Box>
  )
}

/**
 * Política de privacidade (rascunho). Revise com um(a) advogado(a) antes de publicar;
 * os trechos sobre o Google atendem ao que o AdSense exige dos sites parceiros.
 */
export default function PrivacyPage() {
  const consent = useConsent()
  usePageMeta({
    title: 'Privacidade e cookies · OlhaOnda',
    description: 'Como o OlhaOnda trata dados pessoais e cookies, incluindo os anúncios do Google AdSense (LGPD).',
    path: '/privacidade',
  })

  return (
    <Paper sx={{ p: { xs: 2.5, sm: 4 }, maxWidth: 820, mx: 'auto' }}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: 30, md: 38 } }}>
        Política de privacidade e cookies
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.6, mt: 0.5, mb: 3 }}>
        Atualizada em {UPDATED}
      </Typography>

      <Stack spacing={3}>
        <Section title="Quem somos">
          <p>
            O OlhaOnda é um site de previsão de ondas para surf e bodyboard. O controlador dos dados pessoais é {CONTROLLER}. Dúvidas ou pedidos sobre seus dados:{' '}
            <Link href={`mailto:${CONTACT}`} color="secondary">
              {CONTACT}
            </Link>
            .
          </p>
        </Section>

        <Section title="O que coletamos">
          <ul>
            <li>
              <b>Preferências no seu navegador</b> (armazenamento local): último pico visto e sua escolha de cookies.
              Esses dados não saem do seu aparelho.
            </li>
            <li>
              <b>Origem da visita</b>: se você chegar por um link de campanha (com parâmetros "utm" no endereço), guardamos no seu
              navegador o nome da origem e da campanha e a data dessa primeira visita.
              {HAS_COMMUNITY ? ' Se você criar uma conta, essas informações são gravadas junto dela, para sabermos quais campanhas trazem cadastros.' : ' Esses dados não saem do seu aparelho.'} Base legal: legítimo interesse.
            </li>
            <li>
              <b>Localização</b>, só se você tocar em "pico mais perto de mim". Ela é usada no próprio navegador para
              achar o pico e não é enviada nem guardada por nós.
            </li>
            <li>
              <b>Estatísticas de visitas</b> (medidor próprio, sem cookies): a cada página aberta registramos o endereço da página, o site de
              onde você veio (só o domínio, como google.com), os parâmetros de campanha do link de chegada (utm_source, utm_medium e
              utm_campaign, se houver), o tipo de aparelho, o navegador, o sistema{HAS_COMMUNITY ? ' e se você estava com a conta aberta (só sim ou não, sem dizer qual conta)' : ''}. Para contar visitantes sem
              cookies, o servidor gera um código a partir do IP e do navegador com uma chave que muda todo dia e é apagada no dia seguinte;
              o IP não é guardado e o código não permite reconhecer você em outro dia. Os números são vistos só por quem administra o
              site, em conjunto (totais, médias e rankings, como tempo médio por visita e páginas de entrada), para saber quais páginas e picos são mais usados. Base legal: legítimo interesse. Ficam no Supabase (nosso
              banco de dados) por até 13 meses.
            </li>
            <li>
              <b>Previsões</b>: para buscar os dados de ondas e tempo, o site consulta a Open-Meteo com as coordenadas
              do pico escolhido (não as suas).
            </li>
            {HAS_COMMUNITY && (
              <li>
                <b>Conta</b>: nome, apelido, e-mail, senha (guardada de forma criptografada, nunca em texto), cidade, modalidade, nível e
                texto de apresentação, mais a data e a versão do aceite desta política.
              </li>
            )}
            {HAS_COMMUNITY && (
              <li>
                <b>Uso da conta</b>: seus picos favoritos e condições preferidas, os avisos que enviamos a você
                {FEATURES.forum ? ', e o que você publica no fórum (tópicos e respostas, com o seu nome e apelido, visíveis para qualquer pessoa, mesmo sem conta, e que podem aparecer em buscadores como o Google)' : ''}.
                {FEATURES.photos ? ' Pagamentos de fotos são processados pelo Mercado Pago; não vemos dados do seu cartão.' : ''}
              </li>
            )}
            {HAS_COMMUNITY && (
              <li>
                <b>E-mails da conta</b>: se você não confirmar o e-mail, mandamos o link de confirmação de novo até duas vezes. Se ficar
                mais de 30 dias sem abrir o site, podemos mandar um e-mail com a previsão dos seus picos (no máximo um a cada 45 dias).
                Base legal: legítimo interesse. Todo e-mail desses tem um link para parar de receber, que vale na hora.
              </li>
            )}
            {HAS_COMMUNITY && (
              <li>
                <b>Avisos no navegador</b>: se você ativar, guardamos o endereço técnico que o seu navegador gera para receber notificações.
              </li>
            )}
            {HAS_COMMUNITY && FEATURES.whatsapp && (
              <li>
                <b>WhatsApp</b>: se você ligar, guardamos seu número, a data do seu aceite e um registro das mensagens enviadas (por 90 dias).
              </li>
            )}
          </ul>
        </Section>

        {PIXEL_ENABLED && (
          <Section title="Pixel da Meta (Facebook e Instagram)">
            <p>
              Para medir e direcionar nossas campanhas, usamos o Pixel da Meta, só depois que você aceita os cookies. Ele informa à Meta
              as páginas abertas, o pico visto e que um cadastro foi concluído, junto com dados técnicos como endereço IP, navegador e
              cookies da própria Meta. Não enviamos seu nome, e-mail ou telefone. A Meta pode ligar essas visitas à sua conta no
              Facebook ou no Instagram e usá-las para mostrar anúncios, conforme a{' '}
              <Link href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener" color="secondary">
                política de privacidade da Meta
              </Link>
              . Base legal: o seu consentimento, que você pode retirar a qualquer momento no botão "Mudar escolha".
            </p>
          </Section>
        )}

        <Section title="Anúncios e cookies do Google">
          <p>
            Exibimos anúncios do Google AdSense. Fornecedores terceiros, incluindo o Google, usam cookies para veicular
            anúncios com base em visitas anteriores a este e a outros sites. Os cookies de publicidade permitem que o
            Google e seus parceiros veiculem anúncios com base nessas visitas.
          </p>
          <p>
            Você pode desativar a publicidade personalizada nas{' '}
            <Link href="https://adssettings.google.com" target="_blank" rel="noopener" color="secondary">
              Configurações de anúncios do Google
            </Link>{' '}
            e saber mais em{' '}
            <Link href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener" color="secondary">
              como o Google usa dados de sites parceiros
            </Link>
            .
          </p>
          <p>
            Aqui no OlhaOnda, nenhum script de anúncio é carregado antes da sua escolha. Se você optar por "só não
            personalizados", pedimos ao Google anúncios sem perfil de interesses.
          </p>
          {(ADS_ENABLED || PIXEL_ENABLED) && (
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' } }}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Sua escolha atual:{' '}
                {consent === 'granted'
                  ? PIXEL_ENABLED ? 'cookies aceitos' : 'anúncios personalizados'
                  : consent === 'denied'
                    ? PIXEL_ENABLED ? 'cookies recusados' : 'só não personalizados'
                    : 'ainda não escolhida'}
              </Typography>
              <Button size="small" variant="outlined" onClick={() => consentStore.set(null)} sx={{ borderRadius: 99 }}>
                Mudar escolha
              </Button>
            </Stack>
          )}
        </Section>


        {HAS_COMMUNITY && (
          <Section title="Para que usamos e em que base legal">
            <ul>
              <li>Criar e manter a sua conta e mostrar as suas mensagens no fórum: execução do serviço que você pediu e o seu consentimento (aceite no cadastro).</li>
              <li>Avisar quando a previsão combinar com o seu gosto: o seu consentimento, que você retira desligando o aviso do pico ou pausando na conta.</li>
              <li>Segurança, moderação e prevenção a abusos: legítimo interesse.</li>
              <li>Não vendemos seus dados e não usamos o conteúdo da conta para anúncios.</li>
            </ul>
            <p>
              Este serviço é destinado a maiores de 18 anos. Quem administra o site vê os dados da conta (nome, apelido, e-mail,
              cidade e o que você preencheu no perfil), as datas de cadastro e do último acesso, a origem do cadastro, o que você
              escreveu no fórum, seus picos favoritos e se os avisos estão ligados (sem ver o seu número de WhatsApp). Isso é usado só
              para moderar e cuidar da comunidade (apagar mensagens, suspender ou remover contas) e para entender como o site é usado.
              Moderadores veem menos: não veem e-mails nem esses dados. As ações da moderação ficam registradas. As regras estão em /regras.
            </p>
          </Section>
        )}

        {HAS_COMMUNITY && (
          <Section title="Com quem compartilhamos e onde ficam os dados">
            <ul>
              <li>
                <b>Supabase</b> (banco de dados, login e funções do servidor) e <b>Cloudflare</b> (hospedagem do site). Os servidores podem
                ficar fora do Brasil; nesse caso a transferência segue a LGPD (art. 33), com as garantias contratuais desses fornecedores.
              </li>
              <li>
                <b>Open-Meteo</b> (previsão): recebe só as coordenadas do pico.
              </li>
              <li>
                <b>Resend</b> (envio de e-mails): recebe seu e-mail, seu nome e o texto da mensagem, só para entregar o e-mail.
              </li>
              {PIXEL_ENABLED && (
                <li>
                  <b>Meta (Pixel)</b>: com o seu consentimento, recebe os dados de navegação descritos acima.
                </li>
              )}
              {FEATURES.whatsapp && (
                <li>
                  <b>Meta (WhatsApp)</b>: recebe seu número e o texto dos avisos que você pediu.
                </li>
              )}
              <li>Autoridades, quando a lei exigir.</li>
            </ul>
          </Section>
        )}

        {HAS_COMMUNITY && (
          <Section title="Por quanto tempo guardamos">
            <p>
              Enquanto a sua conta existir. Avisos antigos são apagados depois de 180 dias, o registro técnico de mensagens do WhatsApp
              depois de 90 dias. Ao excluir a conta, apagamos seu perfil, favoritos, avisos, inscrições e o que você publicou; cópias de
              segurança do fornecedor saem do sistema em até 30 dias.
            </p>
          </Section>
        )}

        <Section title="Seus direitos (LGPD)">
          <p>
            Pela Lei Geral de Proteção de Dados (Lei 13.709/2018) você pode pedir confirmação do tratamento, acesso, correção,
            portabilidade, anonimização ou exclusão dos seus dados, saber com quem os compartilhamos e revogar consentimentos a
            qualquer momento, pelo e-mail acima. Respondemos em até 15 dias.
          </p>
          {HAS_COMMUNITY && (
            <p>
              Com a conta criada, você faz isso sozinho em{' '}
              <Link component={RouterLink} to="/perfil" color="secondary">
                Meu perfil
              </Link>
              : baixar todos os seus dados (arquivo JSON) e excluir a conta. Também pode reclamar à Autoridade Nacional de Proteção de
              Dados (gov.br/anpd).
            </p>
          )}
          <p>
            Se houver um incidente de segurança que possa causar risco a você, avisaremos você e a ANPD, como a lei determina.
          </p>
        </Section>
      </Stack>
    </Paper>
  )
}
