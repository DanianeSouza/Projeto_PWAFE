# Casos de uso

Enciclopédia One Piece · PWAFE 2026/27

## Actores

| Actor | Tipo | Descrição |
|---|---|---|
| **Utilizador** | Principal | Pessoa que usa a aplicação no navegador, no computador ou no telemóvel. Não há autenticação (o enunciado não a pede). |
| **API One Piece** | Secundário (sistema externo) | api-onepiece.com: interface de programação pública, sem chave e só de leitura, que fornece a lista e o detalhe das personagens. |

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

## Diagrama de casos de uso

![Diagrama de casos de uso](assets/casos-de-uso.png)

Ficheiro editável: [`diagramas/casos-de-uso.drawio`](diagramas/casos-de-uso.drawio). Abrir em https://app.diagrams.net ou com a extensão Draw.io Integration do VS Code.

**Como ler:**
- Linha contínua: o actor inicia o caso de uso.
- `«include»`: o caso de uso **precisa sempre** do outro. Consultar a lista e ver o detalhe obrigam a pedir dados à API.
- `«extend»`: o caso de uso **acrescenta** comportamento opcional ao outro. Pesquisar e filtrar só acontecem dentro da listagem, e só se o utilizador quiser.

## Especificação simplificada

### UC01 · Consultar lista de personagens
- **Actor:** Utilizador
- **Pré-condição:** nenhuma.
- **Fluxo principal:**
  1. O utilizador abre a aplicação (rota `/`).
  2. O sistema mostra "A carregar…" e pede as personagens à API (UC09).
  3. O sistema mostra a grelha de cartões com avatar (iniciais), nome, estado, tripulação e recompensa.
- **Fluxos alternativos:**
  - 2a. O pedido falha (rede ou `resposta.ok` falso): o sistema mostra uma mensagem de erro legível no ecrã, com o código devolvido.
- **Pós-condição:** a lista está visível, ou há uma mensagem de erro.

### UC02 · Pesquisar personagem por nome
- **Actor:** Utilizador
- **Pré-condição:** a lista foi obtida (UC01).
- **Fluxo principal:**
  1. O utilizador escreve no campo de pesquisa (input controlado).
  2. A cada tecla, o sistema mostra só as personagens cujo nome contém o texto, sem distinguir maiúsculas de minúsculas.
  3. O sistema actualiza o número de resultados visíveis.
- **Fluxos alternativos:**
  - 2a. Nenhuma personagem corresponde: o sistema mostra "Nenhuma personagem corresponde à pesquisa".
- **Regra:** a pesquisa respeita o filtro activo (UC03). Um não anula o outro.

### UC03 · Filtrar personagens por estado
- **Actor:** Utilizador
- **Pré-condição:** a lista foi obtida (UC01).
- **Fluxo principal:**
  1. O utilizador escolhe um estado: Todos, Vivo, Morto ou Desconhecido.
  2. O sistema mostra só as personagens desse estado e destaca a opção escolhida.
  3. O sistema actualiza o número de resultados visíveis.
- **Fluxos alternativos:** igual ao 2a do UC02.
- **Regra:** o filtro respeita o texto da pesquisa (UC02).

### UC04 · Ver detalhe de uma personagem
- **Actor:** Utilizador
- **Pré-condição:** nenhuma (o endereço pode ser aberto directamente).
- **Fluxo principal:**
  1. O utilizador carrega num cartão ou abre `/personagens/:id`.
  2. O sistema lê o `id` do endereço e pede essa personagem à API (UC09).
  3. O sistema mostra a ficha completa, com um botão para a acrescentar à lista pessoal (UC05).
- **Fluxos alternativos:**
  - 2a. O `id` não existe ou o pedido falha: o sistema mostra a mensagem de erro e uma ligação para voltar à listagem.

### UC05 · Adicionar personagem à lista pessoal
- **Actor:** Utilizador
- **Pré-condição:** a personagem está visível num cartão ou no detalhe.
- **Fluxo principal:**
  1. O utilizador carrega em "Adicionar à lista".
  2. O sistema cria um array novo com a personagem (spread, nunca `push`).
  3. O botão passa a "Remover da lista" e o contador do menu actualiza.
- **Regra:** a mesma personagem não entra duas vezes.
- **Pós-condição:** a personagem está na lista pessoal, em memória. Ao recarregar a página, a lista perde-se, e o enunciado aceita isso.

### UC06 · Remover personagem da lista pessoal
- **Actor:** Utilizador
- **Pré-condição:** a personagem está na lista pessoal.
- **Fluxo principal:**
  1. O utilizador carrega em "Remover da lista".
  2. O sistema cria um array novo sem essa personagem (`filter`).

### UC07 · Consultar a lista pessoal
- **Actor:** Utilizador
- **Fluxo principal:**
  1. O utilizador abre "A minha lista" (rota `/minha-lista`).
  2. O sistema mostra as personagens guardadas e as notas pessoais.
- **Fluxos alternativos:**
  - 2a. A lista está vazia: o sistema mostra "Ainda não acrescentaste personagens" e uma ligação para a listagem.

### UC08 · Criar nota pessoal sobre uma personagem
- **Actor:** Utilizador
- **Pré-condição:** existe pelo menos uma personagem na lista pessoal.
- **Fluxo principal:**
  1. O utilizador preenche o formulário: personagem (lista), classificação (1 a 5) e comentário.
  2. O utilizador carrega em "Guardar nota".
  3. O sistema valida os campos (comentário com pelo menos 10 caracteres).
  4. O sistema acrescenta a nota de forma imutável, limpa o formulário e mostra "Nota guardada!".
- **Fluxos alternativos:**
  - 3a. A validação falha: o sistema mostra a mensagem junto ao campo e não guarda nada.

### UC09 · Obter dados da API
- **Actor:** API de personagens (secundário)
- **Fluxo principal:**
  1. O serviço (`src/services/api.ts`) faz `fetch` ao endereço da API.
  2. O serviço verifica `resposta.ok`.
  3. O serviço converte o formato da API para o tipo `Personagem` (estado arrumado em vivo/morto/desconhecido, recompensa em número, idade em português) e devolve.
- **Fluxos alternativos:**
  - 2a. `resposta.ok` é falso: o serviço lança `Error` com o código (ex.: "Erro no pedido: 404").
  - 1a. Falha de rede: o `catch` do componente mostra a mensagem.
