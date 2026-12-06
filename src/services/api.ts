import type { Personagem } from '../types'

// =====================================================================
// CAMADA DE SERVIÇO (T04 e PL04, parte B)
// Responsável: Diogo Santos (card #5)
//
// O componente nunca sabe o endereço da API nem o formato dos dados dela.
// Tudo o que fala com o servidor fica neste ficheiro.
//
// Passos (iguais à PL04):
// 1. Definir URL_BASE da API escolhida pelo grupo.
// 2. Definir o tipo PersonagemDaApi (o formato DELES, não o nosso).
// 3. Escrever paraPersonagem(p: PersonagemDaApi): Personagem (a conversão).
// 4. Em cada função: fetch(url, { signal }), verificar resposta.ok,
//    lançar Error com o código se falhar, converter e devolver.
// =====================================================================

// Recebe o sinal do AbortController: quem chama é que decide quando cancelar.
export async function obterPersonagens(sinal: AbortSignal): Promise<Personagem[]> {
  void sinal
  throw new Error('obterPersonagens ainda não foi implementada (card #5)')
}

export async function obterPersonagem(id: number, sinal: AbortSignal): Promise<Personagem> {
  void id
  void sinal
  throw new Error('obterPersonagem ainda não foi implementada (card #5)')
}
