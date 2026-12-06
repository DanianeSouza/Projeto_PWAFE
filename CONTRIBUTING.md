# Como trabalhamos

Regras do grupo para o repositório. São poucas, mas são para cumprir sempre.

## 1. Configuração (uma vez por computador)

```bash
git config --global user.name "Nome Apelido"
git config --global user.email "o-email-da-conta-github@exemplo.pt"
```

Cada pessoa faz commits **com a sua própria conta**. O professor vai usar o histórico para ver quem fez o quê.

## 2. Um card, um ramo, um pull request

O `main` está sempre a funcionar. **Ninguém faz push directo para o `main`.**

```bash
# 1. Partir sempre do main actualizado
git checkout main
git pull

# 2. Criar o ramo do card (o nome está no card)
git checkout -b feat/06-listagem

# 3. Trabalhar com commits pequenos
git add .
git commit -m "feat(listagem): mostra os três estados do pedido"

# 4. Antes de enviar: o build tem de passar
npm run build

# 5. Enviar o ramo e abrir o pull request no GitHub
git push -u origin feat/06-listagem
```

No GitHub: **Compare & pull request**, preencher o modelo e escrever `Closes #6` na descrição. O card fecha-se sozinho quando o PR entra no `main`.

## 3. Nomes dos ramos

| Prefixo | Para quê | Exemplo |
|---|---|---|
| `feat/` | Funcionalidade nova | `feat/09-pesquisa` |
| `fix/` | Correcção de erro | `fix/filtro-nao-limpa` |
| `docs/` | Documentação | `docs/04-readme` |
| `chore/` | Configuração, limpezas | `chore/17-revisao-final` |

## 4. Mensagens de commit

Formato: `tipo(zona): o que muda`, no presente e em português.

```
feat(api): converte a resposta da API para Personagem
fix(formulario): limpa o comentário depois de guardar
docs(readme): acrescenta instruções de execução
```

Fazer commits **ao longo dos dias**, não um só no fim. O enunciado pede "histórico de trabalho ao longo das semanas".

## 5. Revisão

- Cada pull request precisa da **aprovação de outra pessoa do grupo** antes de entrar no `main`.
- Quem revê: abre o ramo (`git checkout feat/...`), corre `npm run dev` e testa. Se encontrar algo, comenta no PR em vez de alterar o código do colega.
- O merge é feito com **"Create a merge commit"** (não com "Squash"), para os commits de cada pessoa ficarem no histórico.
- Depois do merge: apagar o ramo no GitHub e fazer `git checkout main && git pull`.

## 6. Regras do código (vêm do enunciado e das aulas)

- TypeScript sem `any`. Props sempre tipadas com `NomeDoComponenteProps`.
- Um componente por ficheiro, com nome em maiúscula e **no máximo 200 linhas**.
- Estado actualizado de forma imutável: spread, `map` e `filter`. **Nunca `push`** sobre o estado.
- Não usar Context API nem bibliotecas de estado global. O estado partilhado vive no `App` e desce por props.
- O `fetch` só existe em `src/services/api.ts`.
- Todas as imagens com `alt` e todos os campos com `<label>`.
- Só Tailwind: não escrever CSS próprio, salvo uma excepção justificada.

## 7. Se usares IA

O enunciado permite assistentes de programação, mas obriga a declarar onde foram usados. Escreve na descrição do PR o que pediste e o que alteraste. Essa informação vai para a secção "Utilização de IA" do README. **Se não sabes explicar uma linha, ela não entra no PR.**

## 8. Conflitos

Se o GitHub disser que há conflitos:

```bash
git checkout main && git pull
git checkout o-teu-ramo
git merge main
# resolver os ficheiros marcados no VS Code, depois:
git add .
git commit -m "chore: resolve conflitos com o main"
git push
```

Em caso de dúvida, pede ajuda no grupo antes de forçar alguma coisa (**nunca** `git push --force` no `main`).
