# Casos de uso

Enciclopédia One Piece · PWAFE 2026/27

## Actores

| Actor | Tipo | Descrição |
|---|---|---|
| **Utilizador** | Principal | Pessoa que usa a aplicação no navegador, no computador ou no telemóvel. Não há autenticação (o enunciado não a pede). |
| **API One Piece** | Secundário (sistema externo) | onepieceapi.com: interface de programação pública, gratuita, sem chave e só de leitura, que fornece a lista e o detalhe das personagens, com imagens. |

## Lista de casos de uso

| ID | Caso de uso | Requisito do enunciado | Responsável |
|---|---|---|---|
| UC01 | Consultar lista de personagens | D.2 Dados da API | Diogo Santos |
| UC02 | Pesquisar personagem por nome | D.3 Pesquisa | Daniel Souza |
| UC03 | Filtrar personagens por estado | D.3 Filtragem | Daniel Souza |
| UC04 | Ver detalhe de uma personagem | D.1 e D.2 Detalhe por id | Daniane Souza |
| UC05 | Adicionar personagem à lista pessoal | D.4 Lista pessoal | Guilherme Gomes |
| UC06 | Remover personagem da lista pessoal | D.4 Lista pessoal | Guilherme Gomes |
| UC07 | Consultar a lista pessoal | D.1 Terceira rota | Guilherme Gomes |
| UC08 | Criar nota pessoal sobre uma personagem | D.4 Formulário controlado | Guilherme Gomes |
| UC09 | Obter dados da API | D.2 Três estados e `resposta.ok` | Diogo Santos |
| UC10 | Ordenar e limpar filtros | D.3 (cards #11 e #12) | Daniel Souza |
| UC11 | Mostrar mais personagens | Extra (card #20) | Diogo Santos |
| UC12 | Ver os mais procurados | Extra (card #21) | Daniel Souza |
| UC13 | Ver estatísticas da tripulação | Extra (card #22) | Guilherme Gomes |
| UC14 | Lançar a bússola (personagem ao acaso) | Extra (card #23) | Daniane Souza |

Os casos UC11 a UC14 não são pedidos no enunciado. Foram acrescentados pelo grupo como cards extra (#20 a #23).

## Diagrama de casos de uso

![Diagrama de casos de uso](assets/casos-de-uso.png)

Ficheiro editável: [`diagramas/casos-de-uso.drawio`](diagramas/casos-de-uso.drawio). Abrir em https://app.diagrams.net ou com a extensão Draw.io Integration do VS Code.

**Como ler:**
- Linha contínua: o actor inicia o caso de uso.
- `«include»`: o caso de uso **precisa sempre** do outro.
  - Consultar a lista e ver o detalhe obrigam a pedir dados à API (UC09).
  - A listagem mostra sempre o pódio dos mais procurados (UC12).
  - A lista pessoal mostra sempre as estatísticas da tripulação (UC13).
  - Lançar a bússola acaba sempre no detalhe da personagem sorteada (UC04).
- `«extend»`: o caso de uso **acrescenta** comportamento opcional ao outro. Pesquisar, filtrar, ordenar e mostrar mais só acontecem dentro da listagem, e só se o utilizador quiser.

## Especificação simplificada

### UC01 · Consultar lista de personagens
- **Actor:** Utilizador
- **Pré-condição:** nenhuma.
- **Fluxo principal:**
  1. O utilizador abre a aplicação (rota `/`).
  2. O sistema mostra "A consultar os registos..." e pede as personagens à API (UC09).
  3. O sistema mostra o pódio dos mais procurados (UC12) e a grelha com as primeiras 24 personagens. Cada cartão tem o retrato (ou as iniciais, se não houver imagem), nome, raça, estado, tripulação, recompensa e nível de perigo.
- **Fluxos alternativos:**
  - 2a. O pedido falha (rede ou `resposta.ok` falso): o sistema mostra "Mar revolto!" e a mensagem de erro, com o código devolvido.
- **Pós-condição:** a lista está visível, ou há uma mensagem de erro.

### UC02 · Pesquisar personagem por nome
- **Actor:** Utilizador
- **Pré-condição:** a lista foi obtida (UC01).
- **Fluxo principal:**
  1. O utilizador escreve no campo de pesquisa (input controlado).
  2. A cada tecla, o sistema mostra só as personagens cujo nome contém o texto, sem distinguir maiúsculas de minúsculas.
  3. O sistema actualiza o contador ("X de Y personagens") e volta a mostrar só as primeiras 24.
- **Fluxos alternativos:**
  - 2a. Nenhuma personagem corresponde: o sistema mostra "Nenhum pirata encontrado".
- **Regra:** a pesquisa respeita o filtro activo (UC03). Um não anula o outro.

### UC03 · Filtrar personagens por estado
- **Actor:** Utilizador
- **Pré-condição:** a lista foi obtida (UC01).
- **Fluxo principal:**
  1. O utilizador escolhe um estado: Todos, Vivo, Morto ou Desconhecido.
  2. O sistema mostra só as personagens desse estado e destaca a opção escolhida.
  3. O sistema actualiza o contador.
- **Fluxos alternativos:** igual ao 2a do UC02.
- **Regra:** o filtro respeita o texto da pesquisa (UC02).

### UC04 · Ver detalhe de uma personagem
- **Actor:** Utilizador
- **Pré-condição:** nenhuma (o endereço pode ser aberto directamente).
- **Fluxo principal:**
  1. O utilizador carrega num cartão ou abre `/personagens/:id`.
  2. O sistema lê o `id` do endereço, mostra "A procurar nos registos da Marinha..." e pede essa personagem à API (UC09).
  3. O sistema mostra o cartaz "PROCURADO", a ficha e a fruta do diabo (se tiver), com o botão para a juntar à lista pessoal (UC05).
- **Fluxos alternativos:**
  - 2a. O `id` não é um número válido: o sistema mostra "Esse endereço não corresponde a nenhuma personagem." sem fazer o pedido.
  - 2b. O pedido falha: o sistema mostra a mensagem de erro. A ligação "Voltar à listagem" está sempre visível.

### UC05 · Adicionar personagem à lista pessoal
- **Actor:** Utilizador
- **Pré-condição:** a personagem está visível num cartão ou no detalhe.
- **Fluxo principal:**
  1. O utilizador carrega no coração ("Adicionar à minha lista").
  2. O sistema cria um array novo com a personagem (spread, nunca `push`).
  3. O coração fica preenchido, o texto passa a "Remover da minha lista" e o contador do menu actualiza.
- **Regra:** a mesma personagem não entra duas vezes.
- **Pós-condição:** a personagem está na lista pessoal, em memória. Ao recarregar a página, a lista perde-se, e o enunciado aceita isso.

### UC06 · Remover personagem da lista pessoal
- **Actor:** Utilizador
- **Pré-condição:** a personagem está na lista pessoal.
- **Fluxo principal:**
  1. O utilizador carrega outra vez no coração ("Remover da minha lista").
  2. O sistema cria um array novo sem essa personagem (`filter`).

### UC07 · Consultar a lista pessoal
- **Actor:** Utilizador
- **Fluxo principal:**
  1. O utilizador abre "A minha lista" (rota `/minha-lista`).
  2. O sistema mostra as estatísticas da tripulação (UC13), as personagens guardadas, o formulário de notas e as notas pessoais.
- **Fluxos alternativos:**
  - 2a. A lista está vazia: o sistema mostra "A tua lista está vazia" e uma ligação para a listagem.

### UC08 · Criar nota pessoal sobre uma personagem
- **Actor:** Utilizador
- **Pré-condição:** existe pelo menos uma personagem na lista pessoal.
- **Fluxo principal:**
  1. O utilizador preenche o formulário: personagem (lista), classificação (1 a 5 estrelas) e comentário.
  2. O utilizador carrega em "Guardar nota".
  3. O sistema valida os três campos: personagem escolhida, classificação dada e comentário entre 10 e 200 caracteres.
  4. O sistema acrescenta a nota de forma imutável, limpa o formulário e mostra a confirmação.
- **Fluxos alternativos:**
  - 3a. A validação falha: o sistema mostra cada mensagem junto ao seu campo ("Escolhe uma personagem.", "Dá entre 1 e 5 estrelas.", "Escreve pelo menos 10 caracteres." ou "No máximo 200 caracteres.") e não guarda nada.

### UC09 · Obter dados da API
- **Actor:** API One Piece (secundário)
- **Fluxo principal:**
  1. O serviço (`src/services/api.ts`) faz `fetch` ao endereço da API.
  2. O serviço verifica `resposta.ok`.
  3. O serviço converte o formato da API para o tipo `Personagem` (estado arrumado em vivo/morto/desconhecido, recompensa em número, idade e fruta do diabo em português) e devolve.
- **Fluxos alternativos:**
  - 2a. `resposta.ok` é falso: o serviço lança `Error` com o código (ex.: "Erro no pedido: 404").
  - 1a. Falha de rede: o `catch` do componente mostra a mensagem.

### UC10 · Ordenar e limpar filtros
- **Actor:** Utilizador
- **Pré-condição:** a lista foi obtida (UC01).
- **Fluxo principal:**
  1. O utilizador carrega no botão de ordem. Cada clique passa para a seguinte: original, A–Z, Z–A e de novo original.
  2. O sistema ordena as personagens visíveis com `toSorted`, sem alterar a lista original.
  3. Se houver pesquisa, filtro ou ordem activos, aparece "Limpar filtros". Ao carregar, tudo volta ao início.

### UC11 · Mostrar mais personagens (extra, card #20)
- **Actor:** Utilizador
- **Pré-condição:** há mais de 24 personagens visíveis.
- **Fluxo principal:**
  1. O utilizador carrega em "Mostrar mais".
  2. O sistema mostra mais 24 cartões (`slice`, sem novo pedido à API).
- **Regra:** quando a pesquisa ou o filtro mudam, a grelha volta às primeiras 24.

### UC12 · Ver os mais procurados (extra, card #21)
- **Actor:** Utilizador
- **Fluxo principal:**
  1. Na listagem, o sistema calcula as 3 personagens com maior recompensa a partir da lista completa.
  2. O sistema mostra-as num pódio, com ligação para o detalhe de cada uma.
- **Regra:** o pódio não muda com a pesquisa nem com o filtro.

### UC13 · Ver estatísticas da tripulação (extra, card #22)
- **Actor:** Utilizador
- **Pré-condição:** a lista pessoal tem pelo menos uma personagem.
- **Fluxo principal:**
  1. Na página "A minha lista", o sistema calcula a soma das recompensas (`reduce`), o mais procurado e quantos estão vivos.
  2. O sistema mostra os três valores. Nada disto é estado: recalcula-se a cada desenho.

### UC14 · Lançar a bússola (extra, card #23)
- **Actor:** Utilizador
- **Fluxo principal:**
  1. O utilizador carrega em "Lançar a bússola" no cabeçalho (rota `/aleatoria`).
  2. O sistema mostra "A bússola está a girar..." e pede a lista à API (UC09).
  3. O sistema sorteia uma personagem com `Math.random` e abre o detalhe dela (UC04), com `replace: true` para o botão "voltar" do browser não sortear outra vez.
- **Fluxos alternativos:**
  - 2a. O pedido falha ou a lista vem vazia: o sistema mostra a mensagem de erro.
