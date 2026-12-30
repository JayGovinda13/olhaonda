/** Tipos de domínio compartilhados pelo backend real (Supabase) e pelo modo demonstração. */
import type { AlertEventType, AlertState } from '../../supabase/functions/_shared/core/alerts.ts'
import type { SpotPrefs } from '../../supabase/functions/_shared/core/prefs.ts'
import type { DailySummary } from '../../supabase/functions/_shared/core/summary.ts'
import type { Utm } from '../lib/utm'

/** Senha certa, mas a conta ainda não confirmou o e-mail: a tela oferece reenviar o link. */
export class EmailNotConfirmedError extends Error {
  constructor() {
    super('Falta confirmar o seu e-mail. Abra o link que enviamos no cadastro (veja também o spam) ou peça outro abaixo.')
    this.name = 'EmailNotConfirmedError'
  }
}

export type Modality = 'surf' | 'bodyboard' | 'ambos'
export type Level = 'iniciante' | 'intermediario' | 'avancado'
export const MODALITY_LABEL: Record<Modality, string> = { surf: 'Surf', bodyboard: 'Bodyboard', ambos: 'Surf e bodyboard' }
export const LEVEL_LABEL: Record<Level, string> = { iniciante: 'Iniciante', intermediario: 'Intermediário', avancado: 'Avançado' }
/** apelido: 3 a 24 caracteres, letras minúsculas, números, ponto e sublinhado */
export const USERNAME_RE = /^[a-z0-9_.]{3,24}$/

export type Profile = {
  id: string
  name: string
  avatarUrl?: string | null
  isPhotographer: boolean
  /** Fotógrafo já conectou a conta Mercado Pago (recebe direto, com split). */
  paymentsConnected?: boolean
  instagram?: string | null
  username?: string | null
  city?: string | null
  modality?: Modality | null
  level?: Level | null
  bio?: string | null
  /** E-mail de login (só o próprio usuário vê). */
  email?: string | null
  /** Conta com e-mail e senha (quem entra pelo Google não tem senha aqui). */
  hasPassword?: boolean
  /** Conta ativa: pode usar o fórum e os avisos (false = conta suspensa). */
  approved: boolean
  isAdmin: boolean
  /** Moderação (moderador ou administrador): apaga mensagens, trata denúncias e suspende contas. */
  isModerator?: boolean
}

/** Versão da política de privacidade e das regras aceitas no cadastro (registrada na conta). */
export const TERMS_VERSION = '2026-12'

export type AdminUser = {
  id: string
  name: string
  username: string | null
  email: string
  city: string | null
  createdAt: string
  emailConfirmed: boolean
  approvedAt: string | null
  role: 'user' | 'moderator' | 'admin'
  // só para o administrador (moderadores não recebem estes campos)
  /** último login de verdade (senha, Google, link): não muda quando a sessão salva é renovada */
  lastSignInAt?: string | null
  /** última vez que abriu o site com a conta aberta (gravada no máximo a cada 10 minutos) */
  lastSeenAt?: string | null
  /** origem do cadastro (utm_source), quando a pessoa chegou por um link de campanha */
  source?: string | null
  threads?: number
  posts?: number
  favorites?: number
  /** denúncias recebidas nas mensagens dela */
  reportsAgainst?: number
}
/** Ficha completa de uma pessoa (só administrador). Não inclui número de WhatsApp nem dados de push. */
export type AdminUserDetail = {
  id: string
  name: string
  username: string | null
  role: 'user' | 'moderator' | 'admin'
  city: string | null
  modality: string | null
  level: string | null
  bio: string | null
  instagram: string | null
  avatarUrl: string | null
  isPhotographer: boolean
  paymentsConnected: boolean
  createdAt: string
  approvedAt: string | null
  approvedBy: string | null
  termsAcceptedAt: string | null
  termsVersion: string | null
  email: string
  emailConfirmedAt: string | null
  lastSignInAt: string | null
  lastSeenAt?: string | null
  signInMethods: string[]
  origin: { source: string | null; medium: string | null; campaign: string | null; content: string | null; term: string | null; firstSeenAt: string | null } | null
  forum: {
    threads: number
    posts: number
    lastAt: string | null
    reportsMade: number
    reportsAgainst: number
    recent: { kind: 'thread' | 'post'; id: string; threadId: string; excerpt: string; createdAt: string }[]
  }
  favorites: { spotId: string; notify: boolean; createdAt: string }[]
  alerts: { notifications: number; lastNotificationAt: string | null; pushDevices: number; whatsapp: { enabled: boolean; verifiedAt: string; optedOutAt: string | null } | null }
  photos: { sessions: number; ordersPaid: number; spentCents: number; salesPaid: number }
  audit: { at: string; action: AdminAction; admin: string | null }[]
}
/** Denúncia de uma mensagem do fórum, na fila da moderação. */
export type AdminReport = {
  id: number
  kind: 'thread' | 'post'
  targetId: string
  threadId: string
  reason: string
  createdAt: string
  reporter: string | null
  author: string | null
  authorId: string | null
  excerpt: string | null
}
/** Mensagem recente do fórum, para a moderação olhar e apagar. */
export type AdminContent = {
  kind: 'thread' | 'post'
  id: string
  threadId: string
  authorId: string | null
  author: string | null
  excerpt: string
  createdAt: string
}
export type AdminStats = {
  users: number
  active: number
  suspended: number
  new7d: number
  newToday: number
  threads: number
  posts: number
  favorites: number
  openReports: number
}
/** Uma linha de ranking do painel de acessos (página, pico, origem, aparelho...). */
export type TrafficRow = { key: string; views: number; visitors?: number }
export type TrafficTotals = { views: number; visitors: number; visits: number; signups: number }
/** Painel de acessos do administrador (visitantes contados por dia, sem cookies). */
export type AdminTraffic = {
  from: string
  to: string
  totals: TrafficTotals & {
    now: number
    /** visitas reconstruídas (mesmo visitante no dia; 30 min parado = visita nova) */
    sessions: number
    /** dessas, as que viram uma página só */
    bounces: number
    /** tempo médio por visita, em segundos (da primeira à última página; o tempo na última não entra) */
    avgSeconds: number
    /** visualizações com a conta aberta e sem conta (as de antes desse registro não entram em nenhuma) */
    memberViews: number
    guestViews: number
  }
  /** mesmo número de dias logo antes, até o mesmo horário de agora, para comparar */
  previous: TrafficTotals
  /** fim do período anterior (agora menos os dias do período) */
  previousUntil?: string
  daily: { date: string; views: number; visitors: number; signups: number }[]
  /** visualizações por hora do dia (0 a 23, horário de Brasília) */
  hours: number[]
  /** visualizações por dia da semana (0 = domingo) */
  weekdays: number[]
  pages: TrafficRow[]
  /** primeira página da visita */
  entries: TrafficRow[]
  /** inicio, previsao, forum, guia, fotos, conta, institucional, outras */
  sections: TrafficRow[]
  spots: TrafficRow[]
  /** domínio de origem na primeira página da visita; '' = direto */
  sources: TrafficRow[]
  /** utm_source, utm_medium e utm_campaign na chegada */
  campaigns: TrafficRow[]
  mediums: TrafficRow[]
  campaignNames: TrafficRow[]
  /** cadastros no período por utm_source da primeira visita; '' = sem campanha */
  signupSources: TrafficRow[]
  devices: TrafficRow[]
  browsers: TrafficRow[]
  systems: TrafficRow[]
}
export type TrafficEnv = 'production' | 'staging' | 'development'
/** O que o site manda a cada página vista (sem cookies e sem nada que identifique a pessoa). */
export type PageView = {
  env: TrafficEnv
  path: string
  referrer: string | null
  utm: string | null
  utmMedium?: string | null
  utmCampaign?: string | null
  device: 'mobile' | 'tablet' | 'desktop'
  browser: string
  os: string
  entry: boolean
}

export type AdminAction = 'liberou' | 'bloqueou' | 'editou' | 'apagou' | 'dispensou' | 'promoveu' | 'removeu'
export type AdminOverview = {
  stats: AdminStats
  users: AdminUser[]
  /** e-mails nomeados moderadores que ainda não criaram a conta (só o administrador vê) */
  nominations: string[]
  reports: AdminReport[]
  recent: AdminContent[]
  /** picos mais favoritados (só totais), do maior para o menor */
  topSpots: { spotId: string; count: number }[]
  audit: { at: string; action: AdminAction; admin: string | null; target: string | null }[]
}

export type SignUpInput = {
  name: string
  username: string
  email: string
  password: string
  city: string
  modality: Modality
  level: Level
  /** Campanha da primeira visita (UTMs), quando houver. */
  utm?: Utm | null
}

export type ProfilePatch = Partial<Pick<Profile, 'name' | 'username' | 'city' | 'modality' | 'level' | 'bio'>>

export const FORUM_CATEGORIES = [
  { id: 'previsao', label: 'Previsão do dia' },
  { id: 'condicoes', label: 'Condições do mar' },
  { id: 'picos', label: 'Picos e localismo' },
  { id: 'equipamento', label: 'Pranchas e equipamento' },
  { id: 'viagens', label: 'Trips e viagens' },
  { id: 'classificados', label: 'Classificados' },
  { id: 'geral', label: 'Papo geral' },
] as const

export type ForumCategory = (typeof FORUM_CATEGORIES)[number]['id']

export type Thread = {
  id: string
  title: string
  body: string
  category: ForumCategory
  spotId: string | null
  authorId: string
  authorName: string
  /** apelido de quem escreveu (sem @) */
  authorUsername?: string | null
  createdAt: string
  lastActivityAt: string
  replyCount: number
  /** user = tópico de pessoa; daily = resumo diário publicado pelo OlhaOnda */
  kind: 'user' | 'daily'
  forecastDate: string | null
  /** quando o texto foi editado pela última vez (vazio = nunca) */
  editedAt?: string | null
}

/** categorias que pessoas podem escolher (a "previsao" é só do OlhaOnda) */
export const USER_CATEGORIES = FORUM_CATEGORIES.filter((c) => c.id !== 'previsao')

export type Favorite = { spotId: string; prefs: SpotPrefs; notify: boolean; createdAt: string }

export type AppNotification = {
  id: string
  spotId: string
  /** enter = entrou na condição · back = voltou · change = a previsão mudou · lost = saiu (com o motivo) · match = aviso antigo · mention = te marcaram no fórum */
  kind: AlertEventType | 'match' | 'mention'
  sessionDate: string
  title: string
  body: string
  /** caminho no site, ex.: /pico/gua-tombo-palanque?t=2026-11-12T06:00 */
  url: string
  createdAt: string
  readAt: string | null
  /** número do aviso do pico (alerts.ts): o mesmo número nunca é registrado duas vezes */
  eventSeq?: number
}

export type NewNotification = Omit<AppNotification, 'id' | 'createdAt' | 'readAt'>

export type WhatsAppStatus = {
  /** número verificado, no formato +5511999991234 (null = nenhum) */
  phone: string | null
  enabled: boolean
  /** respondeu PARAR no WhatsApp */
  optedOut: boolean
}

export type Post = {
  id: string
  threadId: string
  body: string
  authorId: string
  authorName: string
  authorUsername?: string | null
  createdAt: string
  editedAt?: string | null
}

export type Period = 'manha' | 'tarde'

export type PhotoSession = {
  id: string
  photographerId: string
  photographerName: string
  spotId: string
  date: string // YYYY-MM-DD
  period: Period
  title: string | null
  priceCents: number
  coverUrl: string | null
  photoCount: number
  createdAt: string
}

export type Photo = {
  id: string
  sessionId: string
  previewUrl: string
  width: number
  height: number
}

export type Purchase = {
  id: string
  session: PhotoSession
  photos: Photo[]
  totalCents: number
  status: 'pending' | 'paid' | 'cancelled'
  createdAt: string
}

export type MemberHit = { username: string; name: string }
export type NewThread = { title: string; body: string; category: ForumCategory; spotId: string | null }
export type { AlertEventType, AlertState, DailySummary, SpotPrefs }
export type NewSession = { spotId: string; date: string; period: Period; title: string | null; priceCents: number }

export type AdminEmailStats = {
  unconfirmed: number
  inactive30d: number
  optedOut: number
  remindersSent30d: number
  comebacksSent30d: number
}

export interface Backend {
  readonly mode: 'demo' | 'supabase'

  auth: {
    current(): Promise<Profile | null>
    onChange(cb: (p: Profile | null) => void): () => void
    signInWithEmail(email: string): Promise<void>
    signInWithPassword(email: string, password: string): Promise<void>
    /** Cria a conta. needsConfirmation = precisa confirmar o e-mail antes de entrar. */
    signUp(input: SignUpInput): Promise<{ needsConfirmation: boolean }>
    usernameAvailable(username: string): Promise<boolean>
    /** "Esqueci a senha": manda o link de redefinição. Não revela se o e-mail tem conta. */
    requestPasswordReset(email: string): Promise<{ demoLink?: string }>
    /** Manda de novo o link de confirmação do cadastro. Não revela se o e-mail tem conta. */
    resendConfirmation(email: string): Promise<void>
    /** Para de receber os e-mails do OlhaOnda (lembretes e "volta pro mar") pelo link do próprio e-mail. */
    emailUnsubscribe(token: string): Promise<boolean>
    /** A sessão atual veio de um link de redefinição de senha (só nela vale setNewPassword). */
    recoveryActive(): boolean
    /** Marca que a conta aberta está usando o site agora (última visita, vista pelo administrador). */
    touchSeen?(): Promise<void>
    /** Avisa quando a pessoa chega por um link de redefinição. */
    onRecovery(cb: () => void): () => void
    /** Define a nova senha SEM pedir a antiga; só vale na sessão aberta pelo link de redefinição. */
    setNewPassword(next: string): Promise<void>
    /** Troca a senha. Confere a senha atual antes. */
    changePassword(current: string, next: string): Promise<void>
    updateProfile(patch: ProfilePatch): Promise<void>
    signInWithGoogle(): Promise<void>
    /** Só no modo demonstração. */
    signInDemo?(name: string, isPhotographer: boolean): Promise<void>
    signOut(): Promise<void>
    becomePhotographer(instagram: string | null): Promise<void>
  }

  forum: {
    /** kind: só tópicos de pessoas (user) ou só os resumos diários (daily); vazio = os dois. limit padrão 100. */
    listThreads(filter: { category?: ForumCategory | null; spotId?: string | null; kind?: Thread['kind'] | null; limit?: number }): Promise<Thread[]>
    getThread(id: string): Promise<{ thread: Thread; posts: Post[] } | null>
    createThread(input: NewThread): Promise<Thread>
    reply(threadId: string, body: string): Promise<Post>
    /** Pessoas liberadas para marcar com @ (por apelido ou nome). */
    searchMembers(query: string): Promise<MemberHit[]>
    deletePost(postId: string): Promise<void>
    /** Apaga o próprio tópico, ou qualquer um se for moderação. */
    deleteThread(id: string): Promise<void>
    /** Denuncia uma mensagem para a moderação. */
    report(kind: 'thread' | 'post', id: string, reason: string): Promise<void>
    /** O autor corrige o título e o texto do próprio tópico. */
    editThread(id: string, input: { title: string; body: string }): Promise<Thread>
    /** O autor corrige o texto da própria resposta. */
    editPost(id: string, body: string): Promise<Post>
    /**
     * Só no modo demonstração: publica o resumo do dia (no Supabase quem publica é a Edge Function
     * daily-forecast). Não duplica: um resumo por pico por dia.
     */
    ensureDailyPost?(spotId: string, summary: DailySummary): Promise<void>
  }

  favorites: {
    list(): Promise<Favorite[]>
    save(spotId: string, prefs: SpotPrefs, notify: boolean): Promise<Favorite>
    remove(spotId: string): Promise<void>
  }

  notifications: {
    list(): Promise<AppNotification[]>
    markRead(ids: string[] | 'all'): Promise<void>
    /** Avisa quando chegam/mudam notificações (realtime no Supabase, local na demonstração). */
    onChange(cb: () => void): () => void
    /** Só no modo demonstração: registra um aviso; devolve null se já existia para esse pico e dia. */
    add?(n: NewNotification): Promise<AppNotification | null>
  }

  admin: {
    overview(): Promise<AdminOverview>
    /** Ficha completa de uma pessoa (só administrador). */
    userDetail(userId: string): Promise<AdminUserDetail>
    setAccess(userId: string, allow: boolean): Promise<void>
    /** Apaga uma mensagem (tópico ou resposta) pela moderação. */
    deleteContent(kind: 'thread' | 'post', id: string): Promise<void>
    /** Fecha uma denúncia sem apagar nada. */
    dismissReport(id: number): Promise<void>
    /** Nomeia moderador pelo e-mail: 'promovido' se já tem conta, 'pendente' se vale quando criar a conta. */
    nominateModerator(email: string): Promise<'promovido' | 'pendente'>
    cancelNomination(email: string): Promise<void>
    /** Torna a pessoa moderadora ou volta a usuária. */
    setRole(userId: string, role: 'user' | 'moderator'): Promise<void>
    /** Remove a conta e tudo o que a pessoa escreveu. */
    deleteUser(userId: string): Promise<void>
    /** Edita o nome e o apelido de uma pessoa (apelido vazio = sem apelido). */
    updateProfile(userId: string, name: string, username: string | null): Promise<void>
    /** Painel de acessos (só administrador). days: 1 = hoje. */
    traffic(days: number, env: TrafficEnv): Promise<AdminTraffic>
    /** Lembretes de confirmação e "volta pro mar" enviados (só administrador). */
    emailStats(): Promise<AdminEmailStats>
  }

  /** Medidor de acessos: registra uma página vista. Nunca lança erro. */
  analytics: {
    track(view: PageView): Promise<void>
  }

  /** Direitos do titular (LGPD): levar os dados e excluir a conta. */
  account: {
    exportData(): Promise<Record<string, unknown>>
    deleteAccount(): Promise<void>
  }

  alerts: {
    /** Estado do ciclo de aviso de cada pico favorito, por id do pico. */
    states(): Promise<Record<string, AlertState>>
    /** Só no modo demonstração: o navegador faz o papel da Edge Function e guarda o estado. */
    saveState?(spotId: string, state: AlertState): Promise<void>
  }

  whatsapp: {
    status(): Promise<WhatsAppStatus>
    /** Envia o código de verificação. dryRunCode só vem em ambiente de teste sem credenciais do WhatsApp. */
    start(phone: string): Promise<{ phone: string; dryRunCode?: string }>
    verify(code: string): Promise<{ phone: string }>
    setEnabled(on: boolean): Promise<void>
    unlink(): Promise<void>
  }

  push: {
    /** Chave pública VAPID do servidor; null = push pelo servidor indisponível (avisos locais). */
    readonly vapidPublicKey: string | null
    subscribe(sub: PushSubscriptionJSON): Promise<void>
    unsubscribe(endpoint: string): Promise<void>
    test(): Promise<number>
  }

  photos: {
    listSessions(filter: { spotId?: string | null; date?: string | null }): Promise<PhotoSession[]>
    getSession(id: string): Promise<{ session: PhotoSession; photos: Photo[] } | null>
    mySessions(): Promise<PhotoSession[]>
    createSession(input: NewSession): Promise<PhotoSession>
    /** Recebe o original e a prévia com marca d'água já gerada no navegador. */
    uploadPhoto(sessionId: string, original: File, preview: Blob, size: { width: number; height: number }): Promise<Photo>
    /** Cria o pedido e devolve a URL de pagamento (Mercado Pago Checkout Pro). */
    checkout(sessionId: string, photoIds: string[]): Promise<{ redirectUrl: string }>
    myPurchases(): Promise<Purchase[]>
    downloadUrl(photoId: string): Promise<string>
    /** URL de autorização OAuth do Mercado Pago para o fotógrafo receber direto. */
    connectPaymentsUrl(): Promise<string>
  }
}

export const brl = (cents: number) =>
  (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const PERIOD_LABEL: Record<Period, string> = { manha: 'Manhã', tarde: 'Tarde' }
