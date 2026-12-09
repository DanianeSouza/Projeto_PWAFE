import type { EstadoPersonagem } from '../types'

export type VarianteEtiqueta = 'normal' | 'sucesso' | 'perigo' | 'aviso' | 'destaque'

export const TEXTO_ESTADO: Record<EstadoPersonagem, string> = {
  vivo: 'Vivo',
  morto: 'Morto',
  desconhecido: 'Desconhecido',
}

export const VARIANTE_ESTADO: Record<EstadoPersonagem, VarianteEtiqueta> = {
  vivo: 'sucesso',
  morto: 'perigo',
  desconhecido: 'normal',
}
