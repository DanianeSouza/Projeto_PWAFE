# Enciclopédia One Piece

Trabalho prático da unidade curricular **Programação Web Avançada para Front-end (PWAFE)** · CTeSP em Desenvolvimento de Software · ISTEC Porto · 2026/2027 · Docente: Mário Amorim

Aplicação web em React que obtém as personagens de One Piece de uma API pública e permite pesquisá-las por nome, filtrá-las por estado, ver o detalhe de cada uma e guardá-las numa lista pessoal com notas.

> 🚧 Em desenvolvimento · Entrega: 17/12/2026 · Apresentação: 18/12/2026

## Tema e API

- **Tema:** 4. Enciclopédia de personagens (universo One Piece)
- **Interface de programação:** [api-onepiece.com](https://api-onepiece.com), pública, sem chave e só de leitura
  - Listagem: `GET https://api.api-onepiece.com/v2/characters/en`
  - Detalhe: `GET https://api.api-onepiece.com/v2/characters/en/{id}`
- A API não tem fotografias das personagens: a aplicação mostra avatares com as iniciais do nome.

## Grupo e responsabilidades

| Elemento | N.º | Responsável por | Cards |
|---|---|---|---|
| Daniane Souza | 2025055 | Estrutura do projeto, rotas e layout, página de detalhe, README | #1 a #4 |
| Diogo Santos | 2025001 | Camada de serviço (`api.ts`), listagem com os três estados, cartões, avatar, recompensa e etiquetas | #5 a #8 |
| Daniel Souza | 2025057 | Pesquisa por nome, filtro por estado, contador de resultados, ordenação | #9 a #12 |
| Guilherme Gomes | 2025132 | Lista pessoal (adicionar e remover), página "A minha lista", formulário de notas | #13 a #16 |

- **Quadro de tarefas:** [GitHub Project "Enciclopédia One Piece"](https://github.com/users/DanianeSouza/projects/5)
- **Divisão detalhada:** [`docs/divisao-tarefas.md`](docs/divisao-tarefas.md)

## Tecnologias

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router

## Como executar

Requisitos: Node.js 20.19+ ou 22.12+ (recomendado 24 LTS).

```bash
git clone https://github.com/DanianeSouza/Projeto_PWAFE.git
cd Projeto_PWAFE
npm install
npm run dev
```

Abrir o endereço indicado no terminal (normalmente http://localhost:5173).

| Comando | Para quê |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com o oxlint |

## Estrutura

```
src/
├─ components/   componentes reutilizáveis (Layout, Cabecalho, Seccao, ...)
├─ pages/        um componente por rota
├─ services/     api.ts: o único sítio que faz fetch e converte os dados da API
├─ types.ts      tipos do domínio (Personagem, FrutaDoDiabo, NotaPessoal, ...)
├─ App.tsx       rotas e estado da lista pessoal
└─ main.tsx      ponto de entrada
docs/
├─ assets/       imagens dos diagramas (PNG)
├─ diagramas/    diagramas editáveis (draw.io)
└─ *.md          casos de uso, diagramas, divisão de tarefas, prompts de design
```

## Rotas

| Rota | Ecrã |
|---|---|
| `/` | Listagem com pesquisa, filtro e ordenação |
| `/personagens/:id` | Detalhe de uma personagem |
| `/minha-lista` | Lista pessoal e notas |
| `*` | Página não encontrada |

## Funcionalidades

- [x] Projeto base com Vite, React 19, TypeScript e Tailwind CSS v4
- [x] Três rotas com React Router e página 404
- [ ] Listagem obtida da API com `useEffect` e `fetch`
- [ ] Estados de carregamento, erro e dados
- [ ] Detalhe da personagem obtido pelo identificador
- [ ] Pesquisa por nome (input controlado)
- [ ] Filtro por estado, a funcionar em conjunto com a pesquisa
- [ ] Contador de resultados e mensagem sem resultados
- [ ] Ordenação por nome
- [ ] Adicionar e remover personagens da lista pessoal
- [ ] Formulário de nota pessoal com validação e confirmação
- [ ] Interface responsiva (telemóvel e computador)

## Documentação

| Documento | Conteúdo |
|---|---|
| [Casos de uso](docs/casos-de-uso.md) | Actores, 9 casos de uso, especificação e diagrama |
| [Diagrama de classes](docs/diagrama-classes.md) | Tipos do domínio, serviço da API e componentes |
| [Diagramas de sequência](docs/diagramas-sequencia.md) | Carregar a listagem e guardar uma nota |
| [Divisão de tarefas](docs/divisao-tarefas.md) | Quem faz o quê, calendário e cards |
| [Prompts de design](docs/prompt-figma.md) | Prompts usados no Figma |
| [Como contribuir](CONTRIBUTING.md) | Ramos, commits e pull requests |

## Utilização de IA

Conforme a secção I do enunciado:

| Parte | Ferramenta | Como foi usada |
|---|---|---|
| Estrutura inicial, documentação (casos de uso, diagramas, divisão de tarefas) e prompts de design | Claude (Anthropic) | Gerou uma primeira versão a partir do enunciado e das aulas; revista e ajustada pelo grupo |

_Cada elemento acrescenta aqui as partes em que usou IA._
