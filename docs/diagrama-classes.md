# Diagrama de classes

Enciclopédia One Piece · PWAFE 2026/27

Ficheiro editável: [`diagramas/diagrama-classes.drawio`](diagramas/diagrama-classes.drawio), com duas páginas. Abrir em https://app.diagrams.net ou com a extensão Draw.io Integration do VS Code.

Em React com funções não há classes no sentido clássico. O diagrama mostra a estrutura do código como o professor a ensinou, em duas páginas:

1. **Domínio e serviço:** os tipos de `src/types.ts` (`Personagem`, `EstadoPersonagem`, `FrutaDoDiabo`, `FiltroEstado`, `NotaPessoal`), o formato da API (`PersonagemDaApi`) e o serviço `api.ts`, que converte um no outro (PL04).
2. **Componentes:** páginas e componentes com as **props** (`+`) e o **estado** (`#`, `useState`). O estado da lista pessoal vive no `App` e desce por props, porque o enunciado não permite Context API (T03, "quando o estado tem de subir").

Notas:
- A API não tem fotografias das personagens. O componente `Avatar` mostra as iniciais do nome (como o Avatar da T02).
- `Recompensa` formata o valor em berries, como o `Preco` da PL02.
- Totais e contadores **não são estado**: calculam-se a partir das listas a cada desenho (T03).

## Domínio e serviço

![Diagrama de classes: domínio e serviço](assets/diagrama-classes-1-dominio.png)

## Componentes

![Diagrama de classes: componentes](assets/diagrama-classes-2-componentes.png)
