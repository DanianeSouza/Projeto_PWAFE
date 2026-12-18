# Enciclopédia One Piece

Trabalho prático da unidade curricular **Programação Web Avançada para Front-end (PWAFE)** · CTeSP em Desenvolvimento de Software · ISTEC Porto · 2026/2027 · Docente: Mário Amorim

Aplicação web em React que obtém as personagens de One Piece de uma API pública e permite pesquisá-las por nome, filtrá-las por estado, ver o detalhe de cada uma e guardá-las numa lista pessoal com notas.

> Entrega e apresentação: 18/12/2026
>
> **Site publicado:** https://danianesouza.github.io/Projeto_PWAFE/ (GitHub Pages, atualizado a cada merge no `main`)

## Tema e API

- **Tema:** 4. Enciclopédia de personagens (universo One Piece)
- **Interface de programação:** [One Piece API](https://www.onepieceapi.com) (onepieceapi.com), pública, gratuita, sem chave e só de leitura
  - Listagem: `GET https://www.onepieceapi.com/api/characters?limit=100&page={n}` (no máximo 100 por pedido; a aplicação pede as páginas 4 de cada vez até chegar ao fim)
  - Detalhe: `GET https://www.onepieceapi.com/api/characters/{id}` (o `id` é um código UUID)
- A API traz o retrato de cada personagem e a imagem das frutas do diabo. Se uma imagem não carregar, o avatar mostra as iniciais do nome.
- Começamos com a api-onepiece.com, que não tem imagens das personagens, e mudamos para esta API, que tem os mesmos dados (recompensa, tripulação, fruta, estado, idade e altura) e também as imagens. Não tem o cargo, por isso a ficha mostra a raça.

## Grupo e responsabilidades

| Elemento | N.º | Responsável por | Cards |
|---|---|---|---|
| Daniane Souza | 2025055 | Estrutura do projeto, tema visual, rotas e layout, página de detalhe com cartaz "Procurado", "Lançar a bússola", mudança para a One Piece API, publicação no GitHub Pages, README | #1 a #4, #23 |
| Diogo Santos | 2025001 | Camada de serviço (`api.ts`), listagem com os três estados, cartões, avatar, recompensa e etiquetas, "Mostrar mais", nome japonês e primeira aparição, listagem pelos mais procurados | #5 a #8, #20 |
| Daniel Souza | 2025057 | Pesquisa por nome, filtro por estado, contador de resultados, ordenação, pódio "Os Mais Procurados", histórico de recompensas e afiliações | #9 a #12, #21 |
| Guilherme Gomes | 2025132 | Lista pessoal (adicionar e remover), página "A minha lista", formulário de notas, nível de perigo e estatísticas da tripulação, haki, aniversário e tipo de sangue | #13 a #16, #22 |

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
├─ utils/        funções puras: formatar, filtrar e ordenar, estado, nível de perigo
├─ services/     api.ts: o único sítio que faz fetch e converte os dados da API
├─ types.ts      tipos do domínio (Personagem, FrutaDoDiabo, NotaPessoal, ...)
├─ App.tsx       rotas e estado da lista pessoal
└─ main.tsx      ponto de entrada
docs/
├─ assets/       imagens dos diagramas (PNG)
├─ diagramas/    diagramas editáveis (draw.io)
└─ *.md          casos de uso, diagramas e divisão de tarefas
```

## Rotas

| Rota | Ecrã |
|---|---|
| `/` | Listagem com pesquisa, filtro e ordenação |
| `/personagens/:id` | Detalhe de uma personagem |
| `/minha-lista` | Lista pessoal, estatísticas e notas |
| `/aleatoria` | Escolhe uma personagem ao acaso e abre o detalhe dela |
| `*` | Página não encontrada |

## Funcionalidades

**Pedidas no enunciado**

- [x] Projeto base com Vite, React 19, TypeScript e Tailwind CSS v4
- [x] Três rotas com React Router e página 404
- [x] Listagem obtida da API com `useEffect` e `fetch`, através da camada de serviço
- [x] Estados de carregamento, erro e dados (com `AbortController`)
- [x] Detalhe da personagem obtido pelo identificador
- [x] Pesquisa por nome (input controlado)
- [x] Filtro por estado, a funcionar em conjunto com a pesquisa
- [x] Contador de resultados e mensagem sem resultados
- [x] Ordenação por nome (A–Z, Z–A) e botão para limpar os filtros
- [x] Adicionar e remover personagens da lista pessoal (contador no menu)
- [x] Formulário de nota pessoal com validação e confirmação
- [x] Interface responsiva (telemóvel e computador)

**Extras**

- [x] "Mostrar mais": a listagem mostra 24 personagens de cada vez (#20)
- [x] Pódio "Os Mais Procurados" com as três maiores recompensas (#21)
- [x] Nível de perigo calculado a partir da recompensa e estatísticas da tripulação (#22)
- [x] "Lançar a bússola": abre uma personagem ao acaso; cartaz "Procurado" no detalhe (#23)

**Com a nova API (One Piece API)**

- [x] Retrato de cada personagem nos cartões, no pódio e no cartaz; imagem da fruta do diabo no detalhe
- [x] A listagem começa pelos mais procurados (ordenada pela recompensa)
- [x] Detalhe com nome japonês e primeira aparição (capítulo e episódio)
- [x] Histórico de recompensas com barras e afiliações atuais e antigas
- [x] Haki, aniversário e tipo de sangue
- [x] Publicação automática no GitHub Pages

## Documentação

| Documento | Conteúdo |
|---|---|
| [Casos de uso](docs/casos-de-uso.md) | Actores, 14 casos de uso (UC11 a UC14 são os extras), especificação e diagrama |
| [Diagrama de classes](docs/diagrama-classes.md) | Tipos do domínio, serviço da API e componentes |
| [Diagramas de sequência](docs/diagramas-sequencia.md) | Carregar a listagem, guardar uma nota e lançar a bússola |
| [Divisão de tarefas](docs/divisao-tarefas.md) | Quem faz o quê, calendário e cards |
| [Como contribuir](CONTRIBUTING.md) | Ramos, commits e pull requests |

## Utilização de IA

Conforme a secção I do enunciado:

| Parte | Ferramenta | Como foi usada |
|---|---|---|
| Estrutura inicial, documentação (casos de uso, diagramas, divisão de tarefas) e prompts de design | Claude (Anthropic) | Gerou uma primeira versão a partir do enunciado e das aulas; revista e ajustada pelo grupo |
| Comparação de APIs e mudança para a One Piece API | Claude (Anthropic) | Testou alternativas e preparou a mudança e os guias das partes novas; o grupo reviu e submeteu por pull request |
| Código das funcionalidades e dos extras | Claude (Anthropic) | Propôs o código de cada card, dividido em commits pequenos e com explicações, usando só a matéria das aulas; cada elemento estudou, testou e submeteu a sua parte por pull request |
