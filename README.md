# Enciclopédia One Piece

Trabalho prático da unidade curricular **Programação Web Avançada para Front-end (PWAFE)** · Desenvolvimento de Software · ISTEC Porto · 2026/2027 · Docente: Mário Amorim

Aplicação web em React que obtém personagens de uma API pública e permite pesquisá-las, filtrá-las, ver o detalhe de cada uma e guardá-las numa lista pessoal com notas.

> 🚧 Em desenvolvimento. Entrega a 17/12/2026.

## Tema e API

- **Tema:** 4. Enciclopédia de personagens
- **Universo:** One Piece
- **Interface de programação:** [api-onepiece.com](https://api-onepiece.com) (pública, sem chave, só de leitura), _a aguardar autorização do docente_. Plano B: `rickandmortyapi.com`

## Grupo e responsabilidades

| Elemento | Nº | Responsável por |
|---|---|---|
| Daniane Souza | 2025055 | Estrutura do projeto, rotas e layout, página de detalhe, README |
| Diogo Santos | 2025001 | Camada de serviço (`api.ts`), listagem com os três estados, cartões e etiquetas |
| Daniel Souza | 2025057 | Pesquisa, filtro por estado, contador de resultados, ordenação |
| Guilherme Gomes | 2025132 | Lista pessoal (adicionar e remover), página "A minha lista", formulário de notas |

A divisão detalhada, com os cards, está em [`docs/divisao-tarefas.md`](docs/divisao-tarefas.md).

## Tecnologias

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router

## Como executar

Requisitos: Node.js 20.19+ ou 22.12+ (recomendado 24 LTS).

```bash
git clone <endereço-do-repositório>
cd <pasta-do-repositório>
npm install
npm run dev
```

Abrir o endereço indicado no terminal (normalmente http://localhost:5173).

| Comando | Para quê |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve a versão de produção localmente |

## Estrutura

```
src/
├─ components/   componentes reutilizáveis (Layout, Cabecalho, Seccao, ...)
├─ pages/        um componente por rota
├─ services/     api.ts: o único sítio que faz fetch
├─ types.ts      tipos do domínio (Personagem, NotaPessoal, ...)
├─ App.tsx       rotas e estado da lista pessoal
└─ main.tsx      ponto de entrada
docs/            casos de uso, diagramas, divisão de tarefas, design
```

## Rotas

| Rota | Ecrã |
|---|---|
| `/` | Listagem com pesquisa e filtro |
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
- [ ] Adicionar e remover personagens da lista pessoal
- [ ] Formulário de nota pessoal com validação e confirmação
- [ ] Interface responsiva (telemóvel e computador)

## Documentação

- [Casos de uso](docs/casos-de-uso.md) e [diagrama draw.io](docs/diagramas/casos-de-uso.drawio)
- [Diagrama de classes](docs/diagrama-classes.md) e [diagrama draw.io](docs/diagramas/diagrama-classes.drawio)
- [Diagramas de sequência (draw.io)](docs/diagramas/diagramas-sequencia.drawio)
- Imagens dos diagramas: [`docs/diagramas/png/`](docs/diagramas/png/)
- [Divisão de tarefas e cards](docs/divisao-tarefas.md)
- [Prompt do design (Figma)](docs/prompt-figma.md)
- [Como contribuir (ramos e pull requests)](CONTRIBUTING.md)
- [Guias de cada elemento, passo a passo](docs/guias/)

## Diagramas

### Casos de uso
![Diagrama de casos de uso](docs/diagramas/png/casos-de-uso.png)

### Classes: domínio e serviço
![Diagrama de classes: domínio](docs/diagramas/png/diagrama-classes-1-dominio.png)

### Classes: componentes
![Diagrama de classes: componentes](docs/diagramas/png/diagrama-classes-2-componentes.png)

### Sequência: carregar a listagem
![Diagrama de sequência: listagem](docs/diagramas/png/diagramas-sequencia-1-listagem.png)

### Sequência: guardar nota pessoal
![Diagrama de sequência: nota](docs/diagramas/png/diagramas-sequencia-2-nota.png)

## Utilização de IA

Conforme a secção I do enunciado:

| Parte | Ferramenta | Como foi usada |
|---|---|---|
| Estrutura inicial, documentação (casos de uso, diagramas, divisão de tarefas) e prompt de design | Claude (Anthropic) | Gerou uma primeira versão a partir do enunciado e das aulas; revista e ajustada pelo grupo |

_Cada elemento acrescenta aqui as partes em que usou IA._
