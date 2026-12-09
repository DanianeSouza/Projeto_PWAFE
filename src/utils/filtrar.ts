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
