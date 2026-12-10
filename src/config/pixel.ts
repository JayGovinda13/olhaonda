import { validPixelId } from '../lib/pixelCore'

/**
 * Meta Pixel (Facebook e Instagram). VITE_META_PIXEL_ID = número do Pixel no Gerenciador de Eventos.
 * Vazio = desligado: nenhum script, nenhum aviso novo. Cadastre só no ambiente de produção.
 */
export const PIXEL_ID = validPixelId(import.meta.env.VITE_META_PIXEL_ID as string | undefined)

export const PIXEL_ENABLED = Boolean(PIXEL_ID)
