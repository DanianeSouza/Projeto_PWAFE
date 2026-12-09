export function iniciais(nome: string): string {
  const palavras = nome.trim().split(/\s+/)
  const primeira = palavras[0]?.[0] ?? '?'
  const ultima = palavras.length > 1 ? palavras[palavras.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

export function formatarRecompensa(valor: number): string {
  return `฿ ${valor.toLocaleString('pt-PT').replace(/\s/g, '.')}`
}
