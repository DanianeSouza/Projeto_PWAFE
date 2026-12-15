// Nível de perigo de uma personagem, calculado a partir da recompensa (card #22).
// É um valor DERIVADO: não se guarda em estado, calcula-se sempre que é preciso.
export type Perigo = {
    nivel: number // 0 a 4: quantas barras ficam preenchidas
    texto: string
}

export function nivelDePerigo(recompensa: number | null): Perigo {
    if (recompensa === null) return { nivel: 0, texto: 'Inofensivo' }
    if (recompensa >= 3_000_000_000) return { nivel: 4, texto: 'Lendário' }
    if (recompensa >= 1_000_000_000) return { nivel: 3, texto: 'Muito perigoso' }
    if (recompensa >= 100_000_000) return { nivel: 2, texto: 'Perigoso' }
    return { nivel: 1, texto: 'Procurado' }
}
