export function iniciais(nome: string): string {
  const palavras = nome.trim().split(/\s+/)
  const primeira = palavras[0]?.[0] ?? '?'
  const ultima = palavras.length > 1 ? palavras[palavras.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

export function formatarRecompensa(valor: number): string {
  return `฿ ${valor.toLocaleString('pt-PT').replace(/\s/g, '.')}`
}

export function primeiraAparicao(capitulo: number | null, episodio: number | null): string | null {
  const partes: string[] = []
  if (capitulo) partes.push(`Capítulo ${capitulo}`)
  if (episodio) partes.push(`Episódio ${episodio}`)
  return partes.length > 0 ? partes.join(' · ') : null
}
