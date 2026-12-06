# Guia do Diogo Santos · API e listagem

> ⚠️ **Desatualizado:** este guia foi escrito para a rickandmortyapi.com. O grupo escolheu a api-onepiece.com e o guia vai ser refeito. Não sigas os commits 1 a 7 até lá.

Cards **#5, #8, #7 e #6** · 4 pull requests · 8 commits

No fim deste guia, a aplicação vai buscar as personagens à API e mostra-as numa grelha, com os três estados de um pedido: a carregar, erro e dados. É a base de que o Daniel (pesquisa e filtro), a Daniane (detalhe) e o Guilherme (lista pessoal) precisam. Por isso, este guia é o primeiro.

> **Regras do enunciado:** tens de saber **explicar e alterar** este código na apresentação. Lê a secção "Como explicar" de cada commit antes de o fazeres. O código foi escrito com ajuda de IA (Claude): isso fica declarado no README, no commit 8.

---

## 0. Preparação (uma vez)

```bash
git config --global user.name "Diogo Santos"
git config --global user.email "o-teu-email-do-github"

git clone <endereço-do-repositório>
cd <pasta-do-repositório>
npm install
npm run dev
```

Abre http://localhost:5173 e confirma que vês "Personagens" e "Em construção".

**Em todos os commits:** antes de `git commit`, corre `npm run build`. Tem de terminar sem erros.

---

## PR 1 · Card #5 · Camada de serviço (`api.ts`)

```bash
git checkout main
git pull
git checkout -b feat/05-servico-api
```

### Commit 1 · Acrescentar campos à Personagem

Substitui o conteúdo de `src/types.ts`. Os únicos campos novos são `genero`, `localizacao` e `totalEpisodios`, que o ecrã de detalhe vai precisar. O `descricao` sai porque a API não tem esse campo.

**`src/types.ts`** (ficheiro completo)

```ts
// Tipos do domínio da aplicação.
// Estes são os NOSSOS tipos. O formato em que a API devolve os dados fica
// em src/services/api.ts e é convertido para estes tipos (como na PL04).
// Assim, se o grupo trocar de API, só muda o api.ts.

// Lista fechada de valores (como a Categoria da PL02).
export type EstadoPersonagem = 'vivo' | 'morto' | 'desconhecido'

export type Personagem = {
  id: number
  nome: string
  imagem: string
  estado: EstadoPersonagem
  especie: string
  genero: string
  origem: string
  localizacao: string
  totalEpisodios: number
}

// Valor do filtro: um dos estados ou "todos".
export type FiltroEstado = EstadoPersonagem | 'todos'

// Registo criado pelo utilizador no formulário (requisito 4 do enunciado).
export type NotaPessoal = {
  id: number
  personagemId: number
  nomePersonagem: string
  classificacao: number // 1 a 5
  comentario: string
  criadaEm: string
}
```

```bash
npm run build
git add src/types.ts
git commit -m "feat(tipos): acrescenta género, localização e episódios à Personagem"
```

**Como explicar:** estes são os **nossos** tipos, não os da API. `EstadoPersonagem` é uma lista fechada de valores, como a `Categoria` da PL02. Se alguém escrever `'vivoo'`, o TypeScript dá erro.

### Commit 2 · Obter a lista de personagens

Substitui o conteúdo de `src/services/api.ts`:

**`src/services/api.ts`** (ficheiro completo)

```ts
import type { EstadoPersonagem, Personagem } from '../types'

// =====================================================================
// CAMADA DE SERVIÇO (T04 e PL04, parte B)
// Responsável: Diogo Santos (card #5)
//
// O componente nunca sabe o endereço da API nem o formato dos dados dela.
// Tudo o que fala com o servidor fica neste ficheiro.
// =====================================================================

const URL_BASE = 'https://rickandmortyapi.com/api'

// O formato em que a API devolve uma personagem.
// Não é o nosso tipo Personagem: é o DELES (em inglês e com mais campos).
type PersonagemDaApi = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  gender: string
  origin: { name: string }
  location: { name: string }
  image: string
  episode: string[]
}

// A listagem vem "embrulhada": a lista está dentro de results.
type ListaDaApi = {
  info: { count: number; pages: number }
  results: PersonagemDaApi[]
}

// Traduz o estado da API para a nossa lista fechada de valores.
function paraEstado(status: PersonagemDaApi['status']): EstadoPersonagem {
  if (status === 'Alive') return 'vivo'
  if (status === 'Dead') return 'morto'
  return 'desconhecido'
}

// Converte UMA personagem da API numa Personagem nossa.
function paraPersonagem(p: PersonagemDaApi): Personagem {
  return {
    id: p.id,
    nome: p.name,
    imagem: p.image,
    estado: paraEstado(p.status),
    especie: p.species,
    genero: p.gender,
    origem: p.origin.name,
    localizacao: p.location.name,
    totalEpisodios: p.episode.length,
  }
}

// Recebe o sinal do AbortController: quem chama é que decide quando cancelar.
export async function obterPersonagens(sinal: AbortSignal): Promise<Personagem[]> {
  const resposta = await fetch(`${URL_BASE}/character?page=1`, { signal: sinal })

  // Um 404 ou um 500 NÃO fazem o fetch falhar: temos de ser nós a lançar o erro.
  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  const dados: ListaDaApi = await resposta.json()
  return dados.results.map(paraPersonagem)
}

export async function obterPersonagem(id: number, sinal: AbortSignal): Promise<Personagem> {
  void id
  void sinal
  throw new Error('obterPersonagem ainda não foi implementada (card #5)')
}
```

```bash
npm run build
git add src/services/api.ts
git commit -m "feat(api): obtém a lista de personagens e converte para o nosso tipo"
```

**Como explicar:**
- É o padrão da **PL04, parte B**. O endereço e o formato da API só existem neste ficheiro. Se a API mudar, só se mexe aqui.
- `PersonagemDaApi` é o formato **deles**; `paraPersonagem` traduz para o **nosso** (como o `paraProjeto` da PL04).
- `resposta.ok`: um 404 ou um 500 **não** fazem o `fetch` falhar. Sem esta verificação, íamos tentar ler JSON de uma página de erro e aparecia `Unexpected token '<'`.
- O `sinal` vem de fora, porque é quem chama a função que decide quando cancelar o pedido.
- Pergunta provável do professor: *"Onde está isolado o acesso à API?"* Resposta: em `src/services/api.ts`.

### Commit 3 · Obter uma personagem pelo id

No mesmo ficheiro, substitui **só a última função** (`obterPersonagem`). O ficheiro completo fica assim:

**`src/services/api.ts`** (ficheiro completo)

```ts
import type { EstadoPersonagem, Personagem } from '../types'

// =====================================================================
// CAMADA DE SERVIÇO (T04 e PL04, parte B)
// Responsável: Diogo Santos (card #5)
//
// O componente nunca sabe o endereço da API nem o formato dos dados dela.
// Tudo o que fala com o servidor fica neste ficheiro.
// =====================================================================

const URL_BASE = 'https://rickandmortyapi.com/api'

// O formato em que a API devolve uma personagem.
// Não é o nosso tipo Personagem: é o DELES (em inglês e com mais campos).
type PersonagemDaApi = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  gender: string
  origin: { name: string }
  location: { name: string }
  image: string
  episode: string[]
}

// A listagem vem "embrulhada": a lista está dentro de results.
type ListaDaApi = {
  info: { count: number; pages: number }
  results: PersonagemDaApi[]
}

// Traduz o estado da API para a nossa lista fechada de valores.
function paraEstado(status: PersonagemDaApi['status']): EstadoPersonagem {
  if (status === 'Alive') return 'vivo'
  if (status === 'Dead') return 'morto'
  return 'desconhecido'
}

// Converte UMA personagem da API numa Personagem nossa.
function paraPersonagem(p: PersonagemDaApi): Personagem {
  return {
    id: p.id,
    nome: p.name,
    imagem: p.image,
    estado: paraEstado(p.status),
    especie: p.species,
    genero: p.gender,
    origem: p.origin.name,
    localizacao: p.location.name,
    totalEpisodios: p.episode.length,
  }
}

// Recebe o sinal do AbortController: quem chama é que decide quando cancelar.
export async function obterPersonagens(sinal: AbortSignal): Promise<Personagem[]> {
  const resposta = await fetch(`${URL_BASE}/character?page=1`, { signal: sinal })

  // Um 404 ou um 500 NÃO fazem o fetch falhar: temos de ser nós a lançar o erro.
  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  const dados: ListaDaApi = await resposta.json()
  return dados.results.map(paraPersonagem)
}

// Pede UMA personagem pelo identificador (usado no ecrã de detalhe).
export async function obterPersonagem(id: number, sinal: AbortSignal): Promise<Personagem> {
  const resposta = await fetch(`${URL_BASE}/character/${id}`, { signal: sinal })

  if (resposta.status === 404) {
    throw new Error('Esta personagem não existe.')
  }
  if (!resposta.ok) {
    throw new Error(`Erro no pedido: ${resposta.status}`)
  }

  const dados: PersonagemDaApi = await resposta.json()
  return paraPersonagem(dados)
}
```

```bash
npm run build
git add src/services/api.ts
git commit -m "feat(api): obtém uma personagem pelo identificador"
git push -u origin feat/05-servico-api
```

**Como explicar:** o detalhe pede `/character/ID`. O 404 tem uma mensagem própria ("Esta personagem não existe."), porque é o erro mais provável: um id escrito à mão no endereço.

➡️ **No GitHub:** abre o pull request, preenche o modelo, escreve `Closes #5` e pede a revisão de um colega. Espera pela aprovação e faz o merge com **Create a merge commit**.

---

## PR 2 · Card #8 · Etiqueta com variantes

```bash
git checkout main
git pull
git checkout -b feat/08-etiqueta
```

### Commit 4 · Componente Etiqueta e cores por estado

Cria a pasta `src/utils` e estes dois ficheiros novos:

**`src/utils/estado.ts`** (ficheiro completo)

```ts
import type { EstadoPersonagem } from '../types'

// Texto que o utilizador vê para cada estado.
export const TEXTO_ESTADO: Record<EstadoPersonagem, string> = {
  vivo: 'Vivo',
  morto: 'Morto',
  desconhecido: 'Desconhecido',
}

// Cor da etiqueta para cada estado.
export const VARIANTE_ESTADO: Record<EstadoPersonagem, VarianteEtiqueta> = {
  vivo: 'sucesso',
  morto: 'perigo',
  desconhecido: 'normal',
}

// Lista fechada de variantes da Etiqueta.
export type VarianteEtiqueta = 'normal' | 'destaque' | 'sucesso' | 'aviso' | 'perigo'
```

**`src/components/Etiqueta.tsx`** (ficheiro completo)

```tsx
import type { VarianteEtiqueta } from '../utils/estado'

type EtiquetaProps = {
  texto: string
  variante?: VarianteEtiqueta // opcional: por omissão é 'normal'
}

// Classes do Tailwind para cada variante.
const CORES: Record<VarianteEtiqueta, string> = {
  normal: 'bg-slate-100 text-slate-600',
  destaque: 'bg-sky-100 text-sky-700',
  sucesso: 'bg-emerald-100 text-emerald-700',
  aviso: 'bg-amber-100 text-amber-800',
  perigo: 'bg-red-100 text-red-700',
}

// Pílula pequena com texto (como na T02 e na PL02).
export default function Etiqueta({ texto, variante = 'normal' }: EtiquetaProps) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${CORES[variante]}`}>
      {texto}
    </span>
  )
}
```

```bash
npm run build
git add src/utils/estado.ts src/components/Etiqueta.tsx
git commit -m "feat(etiqueta): cria a Etiqueta com variantes e as cores de cada estado"
git push -u origin feat/08-etiqueta
```

**Como explicar:**
- É a `Etiqueta` da **PL02**, com uma prop opcional: `variante?`, com valor por omissão `'normal'`.
- `Record<EstadoPersonagem, string>` obriga a ter uma entrada para **cada** estado. Se faltar uma, o TypeScript avisa.
- As cores ficam num objeto, em vez de um `if` para cada caso. Para acrescentar uma variante, basta uma linha.

➡️ PR com `Closes #8` → revisão → merge.

---

## PR 3 · Card #7 · Cartões e mensagens

```bash
git checkout main
git pull
git checkout -b feat/07-cartoes
```

### Commit 5 · Componentes de carregamento e de erro

Dois ficheiros novos:

**`src/components/Carregamento.tsx`** (ficheiro completo)

```tsx
type CarregamentoProps = {
  texto?: string
}

// Ecrã "a carregar" de um pedido (um dos três estados da T04).
// role="status" faz os leitores de ecrã anunciarem o texto.
export default function Carregamento({ texto = 'A carregar...' }: CarregamentoProps) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12 text-slate-500">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-sky-600" />
      <p>{texto}</p>
    </div>
  )
}
```

**`src/components/MensagemErro.tsx`** (ficheiro completo)

```tsx
type MensagemErroProps = {
  mensagem: string
}

// Ecrã de erro de um pedido (um dos três estados da T04).
// O erro tem de aparecer no ecrã: escrever na consola não chega.
export default function MensagemErro({ mensagem }: MensagemErroProps) {
  return (
    <div role="alert" className="rounded-2xl bg-red-100 px-5 py-4 text-red-800">
      <p className="font-semibold">Não foi possível obter os dados.</p>
      <p className="mt-1 text-sm">{mensagem}</p>
    </div>
  )
}
```

```bash
npm run build
git add src/components/Carregamento.tsx src/components/MensagemErro.tsx
git commit -m "feat(ui): componentes reutilizáveis de carregamento e de erro"
```

**Como explicar:** são reutilizáveis. A listagem, o detalhe e a lista pessoal usam os mesmos componentes, e por isso os três ecrãs ficam com o mesmo aspeto. `role="status"` e `role="alert"` fazem os leitores de ecrã anunciar a mensagem.

### Commit 6 · Cartão e grelha de personagens

Dois ficheiros novos:

**`src/components/CartaoPersonagem.tsx`** (ficheiro completo)

```tsx
import { Link } from 'react-router'
import type { Personagem } from '../types'
import { TEXTO_ESTADO, VARIANTE_ESTADO } from '../utils/estado'
import Etiqueta from './Etiqueta'

type CartaoPersonagemProps = {
  personagem: Personagem
}

// Cartão de uma personagem. O cartão inteiro leva ao ecrã de detalhe.
export default function CartaoPersonagem({ personagem }: CartaoPersonagemProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/personagens/${personagem.id}`} className="block">
        <img
          src={personagem.imagem}
          alt={`Imagem de ${personagem.nome}`}
          className="aspect-square w-full object-cover"
          loading="lazy"
        />
        <div className="space-y-2 p-4">
          <h3 className="font-semibold text-slate-900">{personagem.nome}</h3>
          <Etiqueta
            texto={TEXTO_ESTADO[personagem.estado]}
            variante={VARIANTE_ESTADO[personagem.estado]}
          />
          <p className="text-sm text-slate-500">
            {personagem.especie} · {personagem.origem}
          </p>
        </div>
      </Link>
    </article>
  )
}
```

**`src/components/GrelhaPersonagens.tsx`** (ficheiro completo)

```tsx
import type { Personagem } from '../types'
import CartaoPersonagem from './CartaoPersonagem'

type GrelhaPersonagensProps = {
  personagens: Personagem[]
}

// Grelha responsiva: 1 coluna no telemóvel, 2 em sm:, 3 em lg: e 4 em xl:.
// A key vem dos dados (o id), nunca do índice (T02).
export default function GrelhaPersonagens({ personagens }: GrelhaPersonagensProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {personagens.map((personagem) => (
        <CartaoPersonagem key={personagem.id} personagem={personagem} />
      ))}
    </div>
  )
}
```

```bash
npm run build
git add src/components/CartaoPersonagem.tsx src/components/GrelhaPersonagens.tsx
git commit -m "feat(cartoes): cartão de personagem e grelha responsiva"
git push -u origin feat/07-cartoes
```

**Como explicar:**
- `map` com `key={personagem.id}`: a key vem dos dados, nunca do índice (**T02**). Se a lista mudar de ordem, o React continua a saber qual é cada cartão.
- O `alt` da imagem é obrigatório no enunciado (requisito 5).
- A grelha é *mobile-first* (**PL01, ex. 9**): `grid-cols-1` serve para todos os ecrãs e `sm:`, `lg:` e `xl:` acrescentam colunas em ecrãs maiores.
- O `Link` leva a `/personagens/:id`, a rota do detalhe da Daniane.

➡️ PR com `Closes #7` → revisão → merge.

---

## PR 4 · Card #6 · Listagem com os três estados

```bash
git checkout main
git pull
git checkout -b feat/06-listagem
```

### Commit 7 · Listagem obtida da API

Substitui o conteúdo de `src/pages/ListagemPage.tsx`:

**`src/pages/ListagemPage.tsx`** (ficheiro completo)

```tsx
import { useEffect, useState } from 'react'
import Carregamento from '../components/Carregamento'
import GrelhaPersonagens from '../components/GrelhaPersonagens'
import MensagemErro from '../components/MensagemErro'
import { obterPersonagens } from '../services/api'
import type { Personagem } from '../types'

// Ecrã de listagem (rota "/").
// Dados da API e três estados: Diogo Santos (card #6).
// Pesquisa, filtro e contador: Daniel Souza (cards #9 a #12).
export default function ListagemPage() {
  // Os três estados de um pedido (T04).
  const [personagens, setPersonagens] = useState<Personagem[]>([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')

  // Corre quando o ecrã aparece. Array vazio: só uma vez.
  // (Em desenvolvimento corre duas vezes por causa do StrictMode.)
  useEffect(() => {
    const controlador = new AbortController()

    async function carregar() {
      try {
        // Uma linha: o componente não sabe o endereço nem o formato da API.
        const dados = await obterPersonagens(controlador.signal)
        setPersonagens(dados)
      } catch (falha) {
        // Se fomos nós a cancelar, não é um erro para mostrar.
        if (controlador.signal.aborted) return
        setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
      } finally {
        if (!controlador.signal.aborted) setACarregar(false)
      }
    }

    carregar()

    // Limpeza: cancela o pedido se o ecrã desaparecer antes da resposta.
    return () => controlador.abort()
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Personagens</h1>

      {aCarregar && <Carregamento texto="A carregar personagens..." />}

      {!aCarregar && erro !== '' && <MensagemErro mensagem={erro} />}

      {!aCarregar && erro === '' && <GrelhaPersonagens personagens={personagens} />}
    </div>
  )
}
```

```bash
npm run dev
```

**Testa antes do commit:**
1. Vês 20 personagens numa grelha.
2. DevTools (F12) → separador **Network** → escolhe **Slow 3G** → recarrega a página: aparece "A carregar personagens...".
3. Em `api.ts`, troca `character?page=1` por `personagens?page=1` → recarrega a página: aparece "Erro no pedido: 404" **no ecrã**. **Volta a pôr `character`.**
4. No separador Network, aparecem 2 pedidos. Isto é normal: é o StrictMode, e só acontece em desenvolvimento.

```bash
npm run build
git add src/pages/ListagemPage.tsx
git commit -m "feat(listagem): obtém as personagens da API com os três estados"
```

**Como explicar** (é a parte mais perguntada, porque é o padrão da **T04**):
- **`useEffect`** corre porque o ecrã apareceu, e não por causa de um clique. Com o array `[]`, corre só uma vez.
- **Sem o array**, o efeito muda o estado, o ecrã redesenha-se, o efeito volta a correr e os pedidos nunca param (o ciclo infinito da T04).
- **Três estados:** `aCarregar`, `erro` e `personagens`. O ecrã mostra sempre um dos três, e nunca uma página em branco.
- **`finally`** corre sempre. É o sítio certo para desligar o "a carregar".
- **`AbortController`:** se o ecrã desaparecer antes de a resposta chegar, o pedido é cancelado. O `return () => controlador.abort()` é a função de limpeza.
- **Porquê dois pedidos?** Por causa do StrictMode, só em desenvolvimento. Não se tira o StrictMode.

### Commit 8 · Atualizar a documentação

1. Em `docs/diagrama-classes.md`, no `class Personagem`, troca a linha `+descricao?: string` por:
   ```
           +genero: string
           +localizacao: string
           +totalEpisodios: number
   ```
2. No `README.md`, na secção **Funcionalidades**, marca com `[x]` estas duas linhas:
   - `Listagem obtida da API com useEffect e fetch`
   - `Estados de carregamento, erro e dados`
3. No `README.md`, na tabela **Utilização de IA**, acrescenta a linha:
   ```
   | Camada de serviço, cartões, etiqueta e listagem (cards #5 a #8) | Claude (Anthropic) | Código gerado a partir das aulas T04/PL04; testado, compreendido e commitado por Diogo Santos |
   ```

```bash
git add docs/diagrama-classes.md README.md
git commit -m "docs: atualiza o diagrama de classes e as funcionalidades concluídas"
git push -u origin feat/06-listagem
```

➡️ PR com `Closes #6` → revisão → merge. **Avisa o grupo**: a partir daqui, o Daniel e a Daniane podem começar.

---

## Resumo

| PR | Card | Ramo | Commits |
|---|---|---|---|
| 1 | #5 Serviço da API | `feat/05-servico-api` | 1, 2, 3 |
| 2 | #8 Etiqueta | `feat/08-etiqueta` | 4 |
| 3 | #7 Cartões e mensagens | `feat/07-cartoes` | 5, 6 |
| 4 | #6 Listagem | `feat/06-listagem` | 7, 8 |

## Se algo falhar

| Sintoma | O que fazer |
|---|---|
| `Cannot find module '../utils/estado'` | O PR 2 ainda não entrou no `main`. Faz `git checkout main && git pull` e cria o ramo de novo. |
| `TS6133: declared but never read` | Ficou um import a mais. Apaga-o. |
| Pedidos sem fim no Network | Falta o `[]` no fim do `useEffect`. |
| `Unexpected token '<'` | Falta a verificação `resposta.ok`. |
| Fica sempre em "A carregar" | O `setACarregar(false)` tem de estar no `finally`. |
| `Failed to fetch` | Sem internet, ou o endereço está errado. Abre o endereço no navegador para confirmar. |
