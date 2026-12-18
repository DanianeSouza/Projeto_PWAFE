// Tipos do domínio da aplicação (tema: One Piece).
// Estes são os NOSSOS tipos. O formato em que a API devolve os dados
// (onepieceapi.com) fica em src/services/api.ts e é convertido para estes
// tipos, como na PL04. Os componentes nunca vêem o formato da API.

// Lista fechada de valores (como a Categoria da PL02).
// A API escreve o estado em inglês ("Alive", "Deceased", "Unknown");
// o api.ts arruma tudo nestes três valores.
export type EstadoPersonagem = 'vivo' | 'morto' | 'desconhecido'

export type FrutaDoDiabo = {
  nome: string // ex.: "Human-Human Fruit"
  nomeJapones: string | null // ex.: "Hito Hito no Mi"
  tipo: string // ex.: "Paramecia", "Logia", "Zoan Mythical"
  imagem: string | null // URL da imagem da fruta
}

// Um grupo a que a personagem pertence (atual) ou pertenceu (antigo).
export type Afiliacao = {
  nome: string // ex.: "Heart Pirates"
  atual: boolean
}

export type Personagem = {
  id: string // a API usa códigos (UUID), ex.: "7cc1d5ca-fb8c-46d4-b521-521fc7b28b3c"
  nome: string
  nomeJapones: string | null // ex.: "モンキー・ディー・ルフィ · Monkī Dī Rufi"
  estado: EstadoPersonagem
  raca: string | null // ex.: "Humans"
  idade: string | null // ex.: "19 anos"
  altura: string | null // ex.: "174 cm"
  recompensa: number | null // em berries; null quando a API não tem
  tripulacao: string | null // ex.: "Straw Hat Pirates"
  fruta: FrutaDoDiabo | null // null quando não comeu nenhuma
  imagem: string | null // URL do retrato da personagem
  primeiroCapitulo: number | null // capítulo do mangá em que aparece pela primeira vez
  primeiroEpisodio: number | null // episódio do anime em que aparece pela primeira vez
  historicoRecompensas: number[] // todas as recompensas, da menor para a maior
  afiliacoes: Afiliacao[] // todos os grupos, atuais e antigos
  haki: string[] // ex.: ["Observação", "Armamento", "Rei"]; vazio se não tiver
  aniversario: string | null // ex.: "5 de maio"
  tipoSangue: string | null // ex.: "F" (os tipos de sangue de One Piece são X, F, S e XF)
}

// Valor do filtro: um dos estados ou "todos".
export type FiltroEstado = EstadoPersonagem | 'todos'

// Registo criado pelo utilizador no formulário (requisito 4 do enunciado).
export type NotaPessoal = {
  id: number
  personagemId: string
  nomePersonagem: string
  classificacao: number // 1 a 5
  comentario: string
  criadaEm: string
}
