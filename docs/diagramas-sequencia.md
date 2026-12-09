# Diagramas de sequência

Enciclopédia One Piece · PWAFE 2026/27

Ficheiro editável: [`diagramas/diagramas-sequencia.drawio`](diagramas/diagramas-sequencia.drawio), com três páginas. Abrir em https://app.diagrams.net ou com a extensão Draw.io Integration do VS Code.

## 1. Carregar a listagem

Os três estados de um pedido (T04 e PL04): a página aparece com "A carregar", o `useEffect` pede os dados ao `api.ts`, o serviço verifica `resposta.ok` e converte os dados para `Personagem`. O bloco `alt` mostra o caminho de sucesso e o de erro. O `finally` desliga sempre o "a carregar".

![Diagrama de sequência: carregar a listagem](assets/diagramas-sequencia-1-listagem.png)

## 2. Guardar uma nota pessoal

Formulário controlado (T03 e PL03): `preventDefault`, validação dos três campos (comentário entre 10 e 200 caracteres), actualização imutável do estado no `App` (`[nota, ...atuais]`, sem `push`), limpeza dos campos e confirmação visível.

![Diagrama de sequência: guardar nota pessoal](assets/diagramas-sequencia-2-nota.png)

## 3. Lançar a bússola

Card extra #23: o cabeçalho leva para `/aleatoria`, a página pede a lista ao `api.ts`, sorteia uma personagem com `Math.random` e muda de rota com `useNavigate`. O `replace: true` tira `/aleatoria` do histórico, para o botão "voltar" do browser não sortear outra vez. O detalhe carrega a personagem pelo `id` do endereço.

![Diagrama de sequência: lançar a bússola](assets/diagramas-sequencia-3-bussola.png)
