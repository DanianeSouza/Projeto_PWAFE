import type { EstadoPersonagem, FrutaDoDiabo, Personagem } from '../types'

const URL_BASE = 'https://api.api-onepiece.com/v2/characters/en'

type FrutaDaApi = {
  name: string
  type: string
  description?: string | null
}

type PersonagemDaApi = {
  id: number
  name: string
  job?: string | null
  size?: string | null
  age?: string | null
  bounty?: string | null
  status?: string | null
  crew?: { name: string } | null
  fruit?: FrutaDaApi | null
}

type TalvezTexto = string | null | undefined

const VIVO = ['alive', 'living', 'vivant', 'vivante']
const MORTO = ['dead', 'deceased', 'décédé', 'décédée', 'mort', 'morte']

function paraEstado(status: TalvezTexto): EstadoPersonagem {
  const texto = (status ?? '').trim().toLowerCase()
  if (VIVO.includes(texto)) return 'vivo'
  if (MORTO.includes(texto)) return 'morto'
  return 'desconhecido'
}

function paraRecompensa(bounty: TalvezTexto): number | null {
  const digitos = (bounty ?? '').replace(/\D/g, '')
  const valor = Number(digitos)
  return valor > 0 ? valor : null
}

function paraTexto(valor: TalvezTexto): string | null {
  const texto = (valor ?? '').trim()
  return texto === '' ? null : texto
}

function paraIdade(age: TalvezTexto): string | null {
  const texto = paraTexto(age)
  return texto === null ? null : texto.replace(/\bans\b/, 'anos')
}

function paraFruta(fruit: FrutaDaApi | null | undefined): FrutaDoDiabo | null {
  if (!fruit) return null
  return {
    nome: fruit.name,
    tipo: fruit.type,
    descricao: fruit.description ?? '',
  }
}

function paraPersonagem(p: PersonagemDaApi): Personagem {
  return {
    id: p.id,
    nome: p.name,
    estado: paraEstado(p.status),
    cargo: paraTexto(p.job),
    idade: paraIdade(p.age),
    altura: paraTexto(p.size),
    recompensa: paraRecompensa(p.bounty),
    tripulacao: p.crew?.name ?? null,
    fruta: paraFruta(p.fruit),
  }
}

export async function obterPersonagens(sinal: AbortSignal): Promise<Personagem[]> {
  const resposta = await fetch(URL_BASE, { signal: sinal })

  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  const dados: PersonagemDaApi[] = await resposta.json()
  return dados.map(paraPersonagem)
}

export async function obterPersonagem(id: number, sinal: AbortSignal): Promise<Personagem> {
  const resposta = await fetch(`${URL_BASE}/${id}`, { signal: sinal })

  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  const dados: PersonagemDaApi | null = await resposta.json()
  if (dados === null) {
    throw new Error('Esta personagem não existe.')
  }

  return paraPersonagem(dados)
}
