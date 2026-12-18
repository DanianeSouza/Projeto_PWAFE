# Divisão de tarefas

Enciclopédia One Piece · PWAFE 2026/27

**Quadro de tarefas:** [GitHub Project "Enciclopédia One Piece"](https://github.com/users/DanianeSouza/projects/5) · **Repositório:** [DanianeSouza/Projeto_PWAFE](https://github.com/DanianeSouza/Projeto_PWAFE)

A avaliação é **individual**: cada pessoa tem de saber **explicar e alterar** o código das suas partes, e o histórico do Git tem de mostrar quem fez o quê. Por isso, cada pessoa tem uma parte inteira e identificável, com 4 cards e 1 extra.

## Quem faz o quê

| Pessoa | Nº | Parte | Cards | Casos de uso | Matéria das aulas |
|---|---|---|---|---|---|
| Daniane Souza | 2025055 | Estrutura, tema, navegação e detalhe | [#1](https://github.com/DanianeSouza/Projeto_PWAFE/issues/1) [#2](https://github.com/DanianeSouza/Projeto_PWAFE/issues/2) [#3](https://github.com/DanianeSouza/Projeto_PWAFE/issues/3) [#4](https://github.com/DanianeSouza/Projeto_PWAFE/issues/4) [#23](https://github.com/DanianeSouza/Projeto_PWAFE/issues/23) | UC04 | T01, T02, rotas, T04 (efeito com [id]) |
| Diogo Santos | 2025001 | Dados da API e listagem | [#5](https://github.com/DanianeSouza/Projeto_PWAFE/issues/5) [#6](https://github.com/DanianeSouza/Projeto_PWAFE/issues/6) [#7](https://github.com/DanianeSouza/Projeto_PWAFE/issues/7) [#8](https://github.com/DanianeSouza/Projeto_PWAFE/issues/8) [#20](https://github.com/DanianeSouza/Projeto_PWAFE/issues/20) | UC01, UC09 | T04, PL04 |
| Daniel Souza | 2025057 | Pesquisa, filtro e ordenação | [#9](https://github.com/DanianeSouza/Projeto_PWAFE/issues/9) [#10](https://github.com/DanianeSouza/Projeto_PWAFE/issues/10) [#11](https://github.com/DanianeSouza/Projeto_PWAFE/issues/11) [#12](https://github.com/DanianeSouza/Projeto_PWAFE/issues/12) [#21](https://github.com/DanianeSouza/Projeto_PWAFE/issues/21) | UC02, UC03 | T03, PL03 (ex. 6) |
| Guilherme Gomes | 2025132 | Lista pessoal e formulário | [#13](https://github.com/DanianeSouza/Projeto_PWAFE/issues/13) [#14](https://github.com/DanianeSouza/Projeto_PWAFE/issues/14) [#15](https://github.com/DanianeSouza/Projeto_PWAFE/issues/15) [#16](https://github.com/DanianeSouza/Projeto_PWAFE/issues/16) [#22](https://github.com/DanianeSouza/Projeto_PWAFE/issues/22) | UC05 a UC08 | T03, PL03 (ex. 1 a 4) |

Os extras (#20 a #23) não são pedidos no enunciado: tornam a aplicação mais divertida e usam a mesma matéria das aulas.

O card [#17](https://github.com/DanianeSouza/Projeto_PWAFE/issues/17) (revisão final) é de todos. Na apresentação de 18/12, cada pessoa mostra e explica a sua parte.

## Calendário

| Data | Marco |
|---|---|
| 05–07/12 | Tema e API decididos (api-onepiece.com); projeto base no GitHub; todos fazem `git clone` |
| 07–08/12 | Design no Figma aprovado pelo grupo |
| 09–13/12 | Desenvolvimento dos cards, com um pull request por card |
| 14–15/12 | Integração, design responsivo e correcções |
| 16/12 | Card #17: build final, README e ensaio da apresentação |
| 17/12 | Site publicado no GitHub Pages; mudança para a One Piece API (onepieceapi.com), com imagens |
| 17–18/12 | Novos dados no detalhe: nome japonês e primeira aparição (Diogo), histórico de recompensas e afiliações (Daniel), haki, aniversário e tipo de sangue (Guilherme) |
| **18/12** | **Entrega**: ligação ao repositório no Google Classroom |
| **18/12, à tarde** | **Apresentação**: 10 minutos, com a aplicação a funcionar |

## Ordem de integração

Cada parte é feita por cima da anterior. Quem vem a seguir só começa depois de o pull request anterior estar no `main`.

| Ordem | Quem | O quê |
|---|---|---|
| 1 | Daniane | Tema visual (letras, cores, sombras), layout e página 404 |
| 2 | Diogo | `api.ts`, listagem, cartões e "Mostrar mais" |
| 3 | Daniel | Pesquisa, filtro, ordenação e "Os Mais Procurados" |
| 4 | Guilherme | Lista pessoal, notas, nível de perigo e estatísticas |
| 5 | Daniane | Contador no menu, detalhe com cartaz, "Lançar a bússola" e README |

Depois da aprovação de um colega no pull request, **é o próprio autor** que faz o merge (*Create a merge commit*) e apaga o ramo.

## Dependências entre cards

```mermaid
flowchart LR
    C1["#1 Base"] --> C2["#2 Layout"]
    C1 --> C5["#5 api.ts"]
    C1 --> C13["#13 Estado lista"]
    C5 --> C6["#6 Listagem"]
    C5 --> C3["#3 Detalhe"]
    C6 --> C11["#11 Pesquisa + filtro"]
    C9["#9 Pesquisa"] --> C11
    C10["#10 Filtro"] --> C11
    C11 --> C12["#12 Ordenar"]
    C7["#7 Cartões"] --> C15["#15 Minha lista"]
    C13 --> C14["#14 Botão favorito"]
    C13 --> C15
    C13 --> C16["#16 Formulário"]
    C14 --> C3
    C8["#8 Etiqueta"] --> C7
    C2 --> C17["#17 Revisão final"]
    C3 --> C17
    C12 --> C17
    C15 --> C17
    C16 --> C17
    C6 --> C20["#20 Mostrar mais"]
    C11 --> C21["#21 Mais procurados"]
    C15 --> C22["#22 Perigo e estatísticas"]
    C3 --> C23["#23 Bússola"]
    C4["#4 README"] --> C17
```

Para ninguém ficar parado à espera dos outros: os tipos já estão em `src/types.ts` e as funções do `api.ts` já têm a assinatura definida. Enquanto o card #5 não estiver pronto, quem precisar de dados pode testar com 2 ou 3 personagens escritas à mão **num ficheiro temporário**, que é apagado antes do pull request (o enunciado não aceita a lista final escrita à mão).

## Cards

### Daniane Souza

#### [#1](https://github.com/DanianeSouza/Projeto_PWAFE/issues/1) · Projeto base: Vite, React 19, TypeScript, Tailwind v4 e React Router

- **Ramo:** `feat/01-projeto-base`
- **Etiqueta:** `estrutura`
- **Prazo:** 07/12

Criar o projeto como na T01/PL01, com a estrutura de pastas da T02 (components, pages, services, types.ts) e as rotas.

**Critérios de aceitação:**
- [ ] npm run dev arranca sem erros
- [ ] Tailwind v4 com plugin no vite.config.ts e @import no index.css
- [ ] Rotas /, /personagens/:id, /minha-lista e * (404)
- [ ] types.ts com Personagem, FrutaDoDiabo, EstadoPersonagem, FiltroEstado e NotaPessoal (One Piece)
- [ ] npm run build sem erros

#### [#2](https://github.com/DanianeSouza/Projeto_PWAFE/issues/2) · Layout e cabeçalho com navegação responsiva

- **Ramo:** `feat/02-layout`
- **Etiqueta:** `estrutura`
- **Prazo:** 09/12

Layout comum (cabeçalho, conteúdo, rodapé) com NavLink a destacar a rota activa e o número de favoritos no menu.

**Critérios de aceitação:**
- [ ] NavLink destaca a página actual
- [ ] Cabeçalho mostra o total de favoritos (recebido por props)
- [ ] Legível a 375 px e em computador
- [ ] Cores e espaçamentos iguais ao design do Figma

#### [#3](https://github.com/DanianeSouza/Projeto_PWAFE/issues/3) · Página de detalhe da personagem (por id)

- **Ramo:** `feat/03-detalhe`
- **Etiqueta:** `api`
- **Prazo:** 12/12
- **Depende de:** #5

Ler o id com useParams, pedir a personagem com obterPersonagem(id) num useEffect com [id] e mostrar a ficha completa: avatar, estado, cargo, idade, altura, recompensa, tripulação e fruta do diabo.

**Critérios de aceitação:**
- [ ] Os três estados: a carregar, erro e dados
- [ ] Erro legível no ecrã (ex.: id inexistente)
- [ ] AbortController no efeito com [id] (T04)
- [ ] Fruta do diabo só aparece se existir
- [ ] Botão de favorito (componente do card #14)
- [ ] Ligação para voltar à listagem

#### [#4](https://github.com/DanianeSouza/Projeto_PWAFE/issues/4) · Página 404, README final e declaração de IA

- **Ramo:** `docs/04-readme`
- **Etiqueta:** `documentação`
- **Prazo:** 16/12

Completar o README com tudo o que o enunciado pede (secção D.6 e I).

**Critérios de aceitação:**
- [ ] Tema, API, elementos e responsabilidades
- [ ] Instruções de execução
- [ ] Lista de funcionalidades concluídas
- [ ] Declaração do uso de IA, por partes
- [ ] Página 404 com ligação para o início

### Diogo Santos

#### [#5](https://github.com/DanianeSouza/Projeto_PWAFE/issues/5) · Camada de serviço: src/services/api.ts

- **Ramo:** `feat/05-servico-api`
- **Etiqueta:** `api`
- **Prazo:** 09/12

Implementar obterPersonagens e obterPersonagem para a api-onepiece.com, como na PL04 (parte B), convertendo o formato da API para o nosso tipo Personagem.

**Critérios de aceitação:**
- [ ] URL_BASE só existe neste ficheiro
- [ ] Tipo PersonagemDaApi + função paraPersonagem
- [ ] paraEstado arruma 'vivant', 'living', 'alive', 'dead', 'deceased'... em vivo/morto/desconhecido
- [ ] paraRecompensa converte '3.000.000.000' em número (ou null)
- [ ] Verifica resposta.ok e lança Error com o código
- [ ] Recebe AbortSignal; sem any

#### [#6](https://github.com/DanianeSouza/Projeto_PWAFE/issues/6) · Listagem com useEffect e os três estados

- **Ramo:** `feat/06-listagem`
- **Etiqueta:** `api`
- **Prazo:** 10/12
- **Depende de:** #5

Na ListagemPage, obter as personagens com useEffect + obterPersonagens e tratar a carregar, erro e dados.

**Critérios de aceitação:**
- [ ] useEffect com array de dependências correcto
- [ ] try/catch/finally; setACarregar(false) no finally
- [ ] Mensagem de erro no ecrã (não só na consola)
- [ ] Testado com endereço errado e com Slow 3G

#### [#7](https://github.com/DanianeSouza/Projeto_PWAFE/issues/7) · Componentes CartaoPersonagem, GrelhaPersonagens, Avatar, Recompensa, Carregamento e MensagemErro

- **Ramo:** `feat/07-cartoes`
- **Etiqueta:** `interface`
- **Prazo:** 11/12

Componentes reutilizáveis com props tipadas. A API não tem fotografias: o Avatar mostra as iniciais do nome. A Recompensa formata os berries (como o Preco da PL02).

**Critérios de aceitação:**
- [ ] Props tipadas (NomeProps)
- [ ] Cartão leva ao detalhe (Link)
- [ ] Grelha: 1 coluna no telemóvel, 2 em sm:, 3–4 em lg:
- [ ] Avatar com aria-label/texto acessível
- [ ] Recompensa: '฿ 3.000.000.000' ou 'Sem recompensa'
- [ ] Nenhum componente com mais de 200 linhas

#### [#8](https://github.com/DanianeSouza/Projeto_PWAFE/issues/8) · Componente Etiqueta com variantes por estado

- **Ramo:** `feat/08-etiqueta`
- **Etiqueta:** `interface`
- **Prazo:** 11/12

Etiqueta (badge) com variante opcional, como na PL02: vivo verde, morto vermelho, desconhecido cinzento.

**Critérios de aceitação:**
- [ ] variante opcional com valor por omissão
- [ ] Usada no cartão e no detalhe
- [ ] Contraste legível

### Daniel Souza

#### [#9](https://github.com/DanianeSouza/Projeto_PWAFE/issues/9) · Campo de pesquisa por nome (input controlado)

- **Ramo:** `feat/09-pesquisa`
- **Etiqueta:** `pesquisa-filtro`
- **Prazo:** 10/12

Componente BarraPesquisa com value + onChange; o estado vive na ListagemPage e desce por props.

**Critérios de aceitação:**
- [ ] Input controlado (value e onChange)
- [ ] label associado ao campo
- [ ] Pesquisa sem distinguir maiúsculas/minúsculas

#### [#10](https://github.com/DanianeSouza/Projeto_PWAFE/issues/10) · Filtro por estado da personagem

- **Ramo:** `feat/10-filtro`
- **Etiqueta:** `pesquisa-filtro`
- **Prazo:** 11/12

Componente FiltroEstados (botões ou select) com o tipo fechado FiltroEstado ('todos' | 'vivo' | 'morto' | 'desconhecido').

**Critérios de aceitação:**
- [ ] Opção activa destacada
- [ ] Tipo fechado, sem strings soltas
- [ ] Acessível por teclado

#### [#11](https://github.com/DanianeSouza/Projeto_PWAFE/issues/11) · Pesquisa e filtro em conjunto, contador e mensagem sem resultados

- **Ramo:** `feat/11-combinar`
- **Etiqueta:** `pesquisa-filtro`
- **Prazo:** 12/12
- **Depende de:** #6, #9, #10

Calcular a lista visível com dois filter encadeados (PL03 ex. 6). O contador é calculado, nunca useState.

**Critérios de aceitação:**
- [ ] Aplicar um não anula o outro
- [ ] Mostra 'X de Y personagens'
- [ ] Mensagem própria quando nada corresponde
- [ ] Nenhum contador em useState

#### [#12](https://github.com/DanianeSouza/Projeto_PWAFE/issues/12) · Ordenar por nome e limpar filtros

- **Ramo:** `feat/12-ordenar`
- **Etiqueta:** `pesquisa-filtro`
- **Prazo:** 13/12

Botão para ordenar A–Z / Z–A sem alterar o array original (toSorted ou [...lista].sort) e botão para limpar pesquisa e filtro.

**Critérios de aceitação:**
- [ ] Ordenação não altera o estado original
- [ ] Limpar repõe pesquisa vazia e filtro 'todos'

### Guilherme Gomes

#### [#13](https://github.com/DanianeSouza/Projeto_PWAFE/issues/13) · Estado da lista pessoal no App (lifting state)

- **Ramo:** `feat/13-estado-lista`
- **Etiqueta:** `lista-pessoal`
- **Prazo:** 10/12

useState de favoritos e notas no App; funções adicionar/remover passadas às páginas por props. Sem Context API.

**Critérios de aceitação:**
- [ ] Adicionar com spread, remover com filter (nunca push)
- [ ] Não deixa repetir a mesma personagem
- [ ] Funções passadas por props às três páginas

#### [#14](https://github.com/DanianeSouza/Projeto_PWAFE/issues/14) · Botão de favorito (adicionar/remover)

- **Ramo:** `feat/14-botao-favorito`
- **Etiqueta:** `lista-pessoal`
- **Prazo:** 11/12
- **Depende de:** #13

BotaoFavorito reutilizável, usado no CartaoPersonagem e no detalhe; o texto muda conforme está ou não na lista.

**Critérios de aceitação:**
- [ ] onClick recebe a função, não a chamada
- [ ] Texto 'Adicionar à lista' / 'Remover da lista'
- [ ] aria-pressed indica o estado

#### [#15](https://github.com/DanianeSouza/Projeto_PWAFE/issues/15) · Página A minha lista

- **Ramo:** `feat/15-minha-lista`
- **Etiqueta:** `lista-pessoal`
- **Prazo:** 12/12
- **Depende de:** #7, #13

Mostrar os favoritos com a grelha de cartões, remover, contador e mensagem quando a lista está vazia.

**Critérios de aceitação:**
- [ ] Mensagem e ligação para a listagem quando vazia
- [ ] Contador calculado
- [ ] Remover actualiza o ecrã e o menu

#### [#16](https://github.com/DanianeSouza/Projeto_PWAFE/issues/16) · Formulário controlado de nota pessoal

- **Ramo:** `feat/16-formulario`
- **Etiqueta:** `lista-pessoal`
- **Prazo:** 13/12
- **Depende de:** #13

FormularioNota com 3 campos (personagem, classificação 1–5, comentário), validação e lista das notas guardadas.

**Critérios de aceitação:**
- [ ] Campos controlados com label
- [ ] preventDefault no onSubmit
- [ ] Validação com mensagem junto ao campo
- [ ] Formulário limpo depois de guardar
- [ ] Confirmação visível ('Nota guardada!')
- [ ] Estado actualizado de forma imutável

### Extras

#### [#20](https://github.com/DanianeSouza/Projeto_PWAFE/issues/20) · Mostrar mais (Diogo Santos)

- **Ramo:** `feat/20-mostrar-mais`
- **Etiqueta:** `interface`
- **Prazo:** 11/12
- **Depende de:** #6

A listagem mostra 24 personagens de cada vez e um botão "Mostrar mais 24" com `slice`.

**Critérios de aceitação:**
- [ ] Quantidade visível guardada em useState
- [ ] Texto "A mostrar X de Y"
- [ ] O botão desaparece quando já se vê tudo

#### [#21](https://github.com/DanianeSouza/Projeto_PWAFE/issues/21) · Pódio "Os Mais Procurados" (Daniel Souza)

- **Ramo:** `feat/21-mais-procurados`
- **Etiqueta:** `interface`
- **Prazo:** 13/12
- **Depende de:** #6

As três maiores recompensas num pódio, calculadas com `toSorted` e `slice` (sem alterar a lista original).

**Critérios de aceitação:**
- [ ] Função pura maisProcurados(lista, quantidade)
- [ ] Cada lugar leva ao detalhe
- [ ] Personagens sem recompensa contam como 0

#### [#22](https://github.com/DanianeSouza/Projeto_PWAFE/issues/22) · Nível de perigo e estatísticas da tripulação (Guilherme Gomes)

- **Ramo:** `feat/22-perigo`
- **Etiqueta:** `lista-pessoal`
- **Prazo:** 14/12
- **Depende de:** #15

Barra de perigo em cada cartão, calculada a partir da recompensa, e três números na "A minha lista": recompensa total, mais procurado e quantos estão vivos.

**Critérios de aceitação:**
- [ ] Valores derivados, nunca em useState
- [ ] Barra com texto acessível (aria-label)
- [ ] Estatísticas atualizam ao adicionar e remover

#### [#23](https://github.com/DanianeSouza/Projeto_PWAFE/issues/23) · Lançar a bússola e cartaz "Procurado" (Daniane Souza)

- **Ramo:** `feat/23-bussola`
- **Etiqueta:** `api`
- **Prazo:** 15/12
- **Depende de:** #3

Botão no menu que abre uma personagem ao acaso (rota `/aleatoria`, `useNavigate` com `replace`) e cartaz "Procurado" no detalhe.

**Critérios de aceitação:**
- [ ] Sorteio com Math.random sobre a lista da API
- [ ] O botão "voltar" do browser não repete o sorteio
- [ ] Erro legível se a API falhar

### Todos

#### [#17](https://github.com/DanianeSouza/Projeto_PWAFE/issues/17) · Revisão final: build, responsivo e acessibilidade

- **Ramo:** `chore/17-revisao-final`
- **Etiqueta:** `revisão`
- **Prazo:** 16/12

Cada pessoa revê as suas partes e testa a aplicação inteira antes da entrega de 17/12.

**Critérios de aceitação:**
- [ ] npm run build sem erros
- [ ] Consola sem avisos (keys, inputs)
- [ ] Testado a 375 px e em computador
- [ ] Sem any e nenhum componente com mais de 200 linhas
- [ ] Ensaio da apresentação: cada um mostra e explica a sua parte
