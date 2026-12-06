# Diagramas de sequência

Enciclopédia One Piece · PWAFE 2026/27

Ficheiro editável: [`diagramas/diagramas-sequencia.drawio`](diagramas/diagramas-sequencia.drawio), com duas páginas. Abrir em https://app.diagrams.net ou com a extensão Draw.io Integration do VS Code.

## 1. Carregar a listagem

Os três estados de um pedido (T04 e PL04): a página aparece com "A carregar", o `useEffect` pede os dados ao `api.ts`, o serviço verifica `resposta.ok` e converte os dados para `Personagem`. O bloco `alt` mostra o caminho de sucesso e o de erro. O `finally` desliga sempre o "a carregar".

![Diagrama de sequência: carregar a listagem](assets/diagramas-sequencia-1-listagem.png)

## 2. Guardar uma nota pessoal

Formulário controlado (T03 e PL03): `preventDefault`, validação, actualização imutável do estado no `App` (`[...notas, nota]`, sem `push`), limpeza dos campos e confirmação visível.

![Diagrama de sequência: guardar nota pessoal](assets/diagramas-sequencia-2-nota.png)
