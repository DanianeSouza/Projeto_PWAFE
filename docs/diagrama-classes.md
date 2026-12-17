# Diagrama de classes

Enciclopédia One Piece · PWAFE 2026/27

Ficheiro editável: [`diagramas/diagrama-classes.drawio`](diagramas/diagrama-classes.drawio), com duas páginas. Abrir em https://app.diagrams.net ou com a extensão Draw.io Integration do VS Code.

Em React com funções não há classes no sentido clássico. O diagrama mostra a estrutura do código como o professor a ensinou, em duas páginas:

1. **Domínio e serviço:**
   - os tipos de `src/types.ts` (`Personagem`, `EstadoPersonagem`, `FrutaDoDiabo`, `FiltroEstado`, `NotaPessoal`);
   - o formato da API (`PersonagemDaApi`) e o serviço `api.ts`, que converte um no outro (PL04);
   - os módulos de funções puras em `src/utils`: `estado.ts` (texto e cor de cada estado), `formatar.ts` (iniciais e recompensa em berries), `filtrar.ts` (pesquisa, filtro, ordem e mais procurados) e `perigo.ts` (nível de perigo a partir da recompensa).
2. **Componentes:** páginas e componentes com as **props** (`+`) e o **estado** (`#`, `useState`). O losango liga cada componente aos que desenha dentro de si. O estado da lista pessoal e das notas vive no `App` e desce por props, porque o enunciado não permite Context API (T03, "quando o estado tem de subir").

Notas:
- O componente `Avatar` mostra o retrato que vem da API (`imagem`). Se não houver imagem, ou se não carregar (`onError`), mostra as iniciais do nome (como o Avatar da T02).
- `Recompensa` formata o valor em berries, como o `Preco` da PL02.
- `BotaoFavorito` é o mesmo botão de coração no cartão (versão compacta) e no detalhe (versão com texto).
- Os componentes dos cards extra também estão no diagrama: `MaisProcurados` (#21), `NivelPerigo` (#22), `EstatisticasTripulacao` (#22), `CartazProcurado` e `AleatoriaPage` (#23). O botão "Mostrar mais" (#20) é estado da `ListagemPage` (`quantos`).
- Totais, contadores, listas filtradas, top 3, nível de perigo e estatísticas **não são estado**: calculam-se a partir das listas a cada desenho (T03).

## Domínio e serviço

![Diagrama de classes: domínio e serviço](assets/diagrama-classes-1-dominio.png)

## Componentes

![Diagrama de classes: componentes](assets/diagrama-classes-2-componentes.png)
