// "Entrar sem senha": só para quem já tem conta. Criar conta é pelo formulário, que pede o aceite dos termos.
// Sem imports, para o teste rodar direto no Node.

interface OtpAuth {
  signInWithOtp(args: {
    email: string
    options: { shouldCreateUser: boolean; emailRedirectTo: string }
  }): Promise<{ error: { code?: string; message: string } | null }>
}

export async function sendAccessLink(auth: OtpAuth, email: string, emailRedirectTo: string) {
  const { error } = await auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo } })
  if (!error) return
  // Não revelamos se o e-mail tem conta: nos dois casos abaixo a tela é a mesma de "enviado".
  // otp_disabled: não há conta (shouldCreateUser: false não cria)
  if (error.code === 'otp_disabled') return
  // há conta e um link acabou de ser enviado (quem não tem conta nunca recebe essa espera)
  if (/only request this after/i.test(error.message)) return
  throw new Error(error.message)
}
