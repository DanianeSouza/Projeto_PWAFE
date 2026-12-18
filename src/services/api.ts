import type { Afiliacao, EstadoPersonagem, FrutaDoDiabo, Personagem } from '../types'

// One Piece API (https://www.onepieceapi.com): pública, gratuita e sem chave.
// Traz os dados e também a imagem de cada personagem e de cada fruta do diabo.
const URL_BASE = 'https://www.onepieceapi.com/api/characters'

// A API devolve no máximo 100 personagens por pedido (paginação).
const POR_PEDIDO = 100

// ---- Formato em que a API devolve os dados (só os campos que usamos) ----

type NomeDaApi = {
  en: string
  jp?: string | null
  romaji?: string | null
}

type RecompensaDaApi = {
  amount: number
  is_active: boolean
}

type FrutaDaApi = {
  name: NomeDaApi
  type: string
  sub_type?: string | null
  image_url?: string | null
  is_active: boolean
}

type AfiliacaoDaApi = {
  name: { en: string }
  is_active: boolean
}

type RacaDaApi = {
  name: { en: string }
}

type PersonagemDaApi = {
  id: string
  name: NomeDaApi
  status?: string | null
  age?: number | null
  height?: number | null
  image_url?: string | null
  bounties?: RecompensaDaApi[] | null
  devil_fruits?: FrutaDaApi[] | null
  affiliations?: AfiliacaoDaApi[] | null
  races?: RacaDaApi[] | null
  first_chapter?: number | null
  first_episode?: number | null
  haki?: string[] | null
  birthday?: { day: number; month: number } | null
  blood_type?: string | null
}

// ---- Conversão do formato da API para os nossos tipos (como na PL04) ----

function paraEstado(status: string | null | undefined): EstadoPersonagem {
  const texto = (status ?? '').trim().toLowerCase()
  if (texto === 'alive') return 'vivo'
  if (texto === 'deceased') return 'morto'
  return 'desconhecido'
}

// A API guarda o histórico de recompensas; usamos a atual (is_active)
// ou, se não houver nenhuma ativa, a maior de todas.
function paraRecompensa(lista: RecompensaDaApi[] | null | undefined): number | null {
  if (!lista || lista.length === 0) return null
  const atual = lista.find((r) => r.is_active)
  const valor = atual ? atual.amount : Math.max(...lista.map((r) => r.amount))
  return valor > 0 ? valor : null
}

// Todas as recompensas que a personagem já teve, da menor para a maior.
// [...] copia o array antes de ordenar: sort altera o array em que é chamado.
function paraHistorico(lista: RecompensaDaApi[] | null | undefined): number[] {
  const valores = (lista ?? []).map((r) => r.amount).filter((valor) => valor > 0)
  return [...valores].sort((a, b) => a - b)
}

// Uma personagem pode ter várias afiliações (ex.: Luffy: "Four Emperors" e "Straw Hat Pirates").
// Para a tripulação escolhemos a atual que seja de piratas; se não houver, a primeira atual.
function paraTripulacao(lista: AfiliacaoDaApi[] | null | undefined): string | null {
  const atuais = (lista ?? []).filter((a) => a.is_active)
  const piratas = atuais.find((a) => a.name.en.includes('Pirates'))
  return (piratas ?? atuais[0])?.name.en ?? null
}

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

// A API dá o dia e o mês em números (ex.: { day: 5, month: 5 }); aqui fica "5 de maio".
// O mês 1 é janeiro, mas no array janeiro está na posição 0: por isso month - 1.
function paraAniversario(data: { day: number; month: number } | null | undefined): string | null {
  if (!data) return null
  return `${data.day} de ${MESES[data.month - 1]}`
}

// "Unknown" quer dizer que não se sabe: fica null, e a ficha mostra "Desconhecido".
function paraTipoSangue(tipo: string | null | undefined): string | null {
  if (!tipo || tipo === 'Unknown') return null
  return tipo
}

// A API escreve o haki em inglês; aqui fica em português.
const NOMES_HAKI: Record<string, string> = {
  observation: 'Observação',
  armament: 'Armamento',
  conquerors: 'Rei',
}

function paraHaki(lista: string[] | null | undefined): string[] {
  return (lista ?? []).map((tipo) => NOMES_HAKI[tipo] ?? tipo)
}

function paraAfiliacoes(lista: AfiliacaoDaApi[] | null | undefined): Afiliacao[] {
  return (lista ?? []).map((a) => ({ nome: a.name.en, atual: a.is_active }))
}

function paraFruta(lista: FrutaDaApi[] | null | undefined): FrutaDoDiabo | null {
  const fruta = (lista ?? []).find((f) => f.is_active) ?? lista?.[0]
  if (!fruta) return null
  return {
    nome: fruta.name.en,
    nomeJapones: fruta.name.romaji ?? null,
    // ex.: "Zoan" + "Mythical" = "Zoan Mythical"
    tipo: fruta.sub_type ? `${fruta.type} ${fruta.sub_type}` : fruta.type,
    imagem: fruta.image_url ?? null,
  }
}

function paraPersonagem(p: PersonagemDaApi): Personagem {
  return {
    id: p.id,
    nome: p.name.en,
    // Junta a escrita japonesa e a leitura em letras latinas; filter tira as que faltarem.
    nomeJapones: [p.name.jp, p.name.romaji].filter((parte) => parte).join(' · ') || null,
    estado: paraEstado(p.status),
    raca: p.races?.[0]?.name.en ?? null,
    idade: p.age ? `${p.age} anos` : null,
    altura: p.height ? `${p.height} cm` : null,
    recompensa: paraRecompensa(p.bounties),
    tripulacao: paraTripulacao(p.affiliations),
    fruta: paraFruta(p.devil_fruits),
    imagem: p.image_url ?? null,
    primeiroCapitulo: p.first_chapter ?? null,
    primeiroEpisodio: p.first_episode ?? null,
    historicoRecompensas: paraHistorico(p.bounties),
    afiliacoes: paraAfiliacoes(p.affiliations),
    haki: paraHaki(p.haki),
    aniversario: paraAniversario(p.birthday),
    tipoSangue: paraTipoSangue(p.blood_type),
  }
}

// ---- Pedidos ----

async function pedirPagina(pagina: number, sinal: AbortSignal): Promise<PersonagemDaApi[]> {
  const resposta = await fetch(`${URL_BASE}?limit=${POR_PEDIDO}&page=${pagina}`, { signal: sinal })

  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  return resposta.json()
}

// Pede todas as páginas, 4 de cada vez (Promise.all), até chegar uma página incompleta:
// isso quer dizer que chegámos ao fim da lista.
export async function obterPersonagens(sinal: AbortSignal): Promise<Personagem[]> {
  const todas: PersonagemDaApi[] = []
  let pagina = 1
  let acabou = false

  while (!acabou) {
    const paginas = [pagina, pagina + 1, pagina + 2, pagina + 3]
    const resultados = await Promise.all(paginas.map((n) => pedirPagina(n, sinal)))

    for (const lote of resultados) {
      todas.push(...lote)
      if (lote.length < POR_PEDIDO) acabou = true
    }
    pagina += paginas.length
  }

  return todas
    .map(paraPersonagem)
    .toSorted((a, b) => (b.recompensa ?? 0) - (a.recompensa ?? 0))
}

export async function obterPersonagem(id: string, sinal: AbortSignal): Promise<Personagem> {
  const resposta = await fetch(`${URL_BASE}/${encodeURIComponent(id)}`, { signal: sinal })

  if (resposta.status === 404) {
    throw new Error('Esta personagem não existe.')
  }
  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  const dados: PersonagemDaApi = await resposta.json()
  return paraPersonagem(dados)
}
