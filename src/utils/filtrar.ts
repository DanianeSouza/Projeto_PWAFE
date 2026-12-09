import type { FiltroEstado, Personagem } from '../types'
// Função pura: recebe a lista completa e os critérios, devolve uma lista NOVA.
// Nunca altera a lista original (o estado do React não se muda à mão).
// Pesquisa e filtro aplicam-se em conjunto: um não anula o outro.
export function filtrarPersonagens(
lista: Personagem[],
pesquisa: string,
filtro: FiltroEstado,
): Personagem[] {
const texto = pesquisa.trim().toLowerCase()
return lista
.filter((p) => p.nome.toLowerCase().includes(texto))
.filter((p) => filtro === 'todos' || p.estado === filtro)
}
// Ordem escolhida pelo utilizador.
export type Ordem = 'original' | 'az' | 'za'
// toSorted devolve uma lista NOVA ordenada (o sort normal alteraria a original).
// localeCompare compara texto com as regras do português (acentos, maiúsculas).
export function ordenarPorNome(lista: Personagem[], ordem: Ordem): Personagem[] {
if (ordem === 'original') return lista
const ordenada = lista.toSorted((a, b) => a.nome.localeCompare(b.nome, 'pt'))
return ordem === 'az' ? ordenada : ordenada.toReversed()
}
// As personagens com as maiores recompensas (card #21).
// toSorted não altera a lista original; slice fica só com as primeiras.
// Quem não tem recompensa (null) conta como 0 e fica no fim.
export function maisProcurados(lista: Personagem[], quantidade: number): Personagem[] {
return lista
.toSorted((a, b) => (b.recompensa ?? 0) - (a.recompensa ?? 0))
.slice(0, quantidade)
}