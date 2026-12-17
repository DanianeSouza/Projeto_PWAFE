// Tipos do domínio da aplicação (tema: One Piece).
// Estes são os NOSSOS tipos. O formato em que a API devolve os dados
// (api-onepiece.com) fica em src/services/api.ts e é convertido para estes
// tipos, como na PL04. Os componentes nunca vêem o formato da API.

// Lista fechada de valores (como a Categoria da PL02).
// A API escreve o estado de várias maneiras ("vivant", "living", "alive"...);
// o api.ts arruma tudo nestes três valores.
export type EstadoPersonagem = 'vivo' | 'morto' | 'desconhecido'

export type FrutaDoDiabo = {
  nome: string // ex.: "Gomu Gomu no Mi"
  nomeJapones: string | null
  tipo: string // ex.: "Paramecia", "Logia", "Zoan"
  imagem: string | null
}

export type Personagem = {
  id: string
  nome: string
  nomeJapones: string | null
  estado: EstadoPersonagem
  raca: string | null
  idade: string | null // ex.: "19 anos"
  altura: string | null // ex.: "174 cm"
  recompensa: number | null // em berries; null quando a API não tem
  tripulacao: string | null // ex.: "The Chapeau de Paille crew"
  fruta: FrutaDoDiabo | null // null quando não comeu nenhuma
  imagem: string | null
  primeiroCapitulo: number | null
  primeiroEpisodio: number | null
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
