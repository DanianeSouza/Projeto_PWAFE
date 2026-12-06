# Prompts para o Figma

Para colar no Figma Make, **por esta ordem**: primeiro o estilo e os componentes, depois os ecrãs.

O tema é pirata e marítimo, com as cores de One Piece: mar azul, vermelho, amarelo palha e pergaminho. As ilustrações são originais: navios, mapas do tesouro, cartazes de "procurado", ondas e bússolas. **Não se usam personagens, bandeiras nem logótipos da série**, porque são obra protegida, **nem emojis**.

A API não tem fotografias: as personagens aparecem como **avatares com iniciais** dentro de um medalhão.

Fontes do Google Fonts: **Pirata One** para os títulos, **Bangers** para números e recompensas e **Nunito** para o texto. No código entram com um `<link>` no `index.html` e um `@theme` no `index.css`. As ilustrações exportam-se do Figma como SVG para `src/assets/` e usam-se com `<img alt="...">`.

## Prompt 1 · Estilo e componentes

```text
Cria o sistema visual de uma aplicação web chamada "Enciclopédia One Piece": uma enciclopédia
de personagens de piratas, divertida, colorida e com muita personalidade, como um diário de
bordo ilustrado. É um trabalho académico em React + Tailwind CSS v4: usa a paleta e a escala
do Tailwind e dá às cores e estilos os nomes do Tailwind. Interface em português de Portugal.

REGRAS IMPORTANTES
- Não desenhes personagens, bandeiras, logótipos nem qualquer arte oficial da série.
- NÃO uses emojis em lado nenhum. Todos os ícones são desenhados à medida, no mesmo estilo
  (traço grosso de 2,5 px, cantos arredondados, ligeiramente irregular, como desenhado à mão).
- Ilustrações originais de temática pirata e marítima: navio à vela visto de lado, ondas,
  bússola, mapa do tesouro com um X e um caminho tracejado, âncora, baú, gaivotas, pergaminho,
  luneta, ilha com palmeira, nuvens arredondadas.

PALETA (inspirada nas cores de One Piece)
- Mar: sky-500, sky-700, cyan-400 (espuma) e blue-950 (mar profundo, rodapé)
- Vermelho pirata: red-600 (acção principal, destaques) e red-700 (hover)
- Amarelo palha/ouro: amber-400 (destaques, recompensas), yellow-300 (brilhos)
- Pergaminho: amber-50 e orange-50 (fundos de cartões e cartazes), stone-800 (texto)
- Estados: Vivo emerald-500/emerald-100, Morto red-600/red-100, Desconhecido stone-500/stone-200
- Tipos de fruta do diabo: Paramecia violet-600/violet-100, Zoan orange-600/orange-100,
  Logia cyan-600/cyan-100

TIPOGRAFIA (Google Fonts)
- Títulos: "Pirata One" (ou "Bangers" para números e recompensas), grande e com personalidade
- Texto: "Nunito", arredondada e legível
- Recompensas: "Bangers", com números tabulares

ESTILO DOS ELEMENTOS
- Cartões com fundo pergaminho (amber-50), borda stone-800 de 2 px, rounded-2xl e
  sombra "deslocada" sólida (4 px para baixo e para a direita, stone-800), estilo autocolante.
- Hover dos cartões: sobem 2 px e a sombra cresce.
- Botões em forma de pílula com a mesma borda e sombra sólida; o primário é red-600 com
  texto branco; o secundário é amber-400 com texto stone-900.
- Pormenores: textura leve de papel nos fundos de pergaminho; padrão de pontos (meio-tom)
  muito subtil nos cabeçalhos de secção, como numa página de manga.
- Etiquetas em pílula com borda de 2 px.
- Acessibilidade: contraste AA em todo o texto, foco visível (anel cyan-400 de 3 px),
  rótulos visíveis em todos os campos.

COMPONENTES (com variantes)
- Cabecalho: céu sky-500 com nuvens desenhadas, título "Enciclopédia One Piece" em
  Pirata One branco com contorno stone-900, navio pequeno a navegar sobre ondas na base;
  navegação em pílulas "Personagens" e "A minha lista (3)" (activa: red-600).
- Rodape: mar profundo blue-950 com ondas no topo e texto pequeno.
- Avatar: medalhão circular com moldura de corda (anel amber-400 com traços), 2 iniciais
  em Bangers sobre uma de 6 cores (sky-600, red-600, amber-500, emerald-600, violet-600,
  orange-600). Tamanhos 64 px e 160 px.
- CartazProcurado: cartaz de recompensa genérico em pergaminho envelhecido com bordas
  irregulares, a palavra "PROCURADO" no topo, o avatar grande no meio, o nome em maiúsculas
  e a recompensa "฿ 3.000.000.000" em Bangers red-700. Variante "Sem recompensa".
- CartaoPersonagem: avatar, nome, cargo, etiqueta de estado, tripulação (uma linha) e
  recompensa; botão-âncora para adicionar à lista (vazio / preenchido "Na lista").
- Etiqueta (vivo, morto, desconhecido, paramecia, zoan, logia)
- BarraPesquisa: campo com ícone de luneta; estados vazio, foco e preenchido.
- FiltroEstados: 4 pílulas "Todos", "Vivo", "Morto", "Desconhecido".
- Botao (primário, secundário, perigo; normal, hover, desactivado)
- Classificacao: 5 estrelas desenhadas (0 a 5 preenchidas a amber-400)
- CampoFormulario (normal, foco, erro), Confirmacao (faixa emerald com ícone de âncora)
- Carregamento: navio a balançar sobre ondas + "A içar as velas…"
- MensagemErro: garrafa com mensagem dentro + texto do erro
- MensagemVazia: mapa do tesouro sem X + texto

Organiza o ficheiro em páginas: "Estilos" (cores, tipografia, sombras, ícones),
"Ilustrações" e "Componentes". Usa Auto Layout em tudo.
```

## Prompt 2 · Listagem e detalhe

```text
Usando o sistema visual e os componentes já criados, desenha estes ecrãs em Desktop 1440 px
e Mobile 375 px. Sem emojis e sem arte oficial de One Piece.

1. LISTAGEM (rota "/")
- Cabeçalho com céu, nuvens e navio.
- Faixa de boas-vindas: título "Todos os piratas, marinheiros e lendas" em Pirata One,
  subtítulo "786 personagens à espera de serem descobertas", e à direita uma ilustração de
  um mapa do tesouro desenrolado (no telemóvel o mapa fica por baixo, mais pequeno).
- Barra de ferramentas num cartão de pergaminho: pesquisa "Pesquisar por nome",
  filtros "Todos / Vivo / Morto / Desconhecido", botão "Ordenar A–Z", ligação
  "Limpar filtros" e o contador "24 de 786 personagens".
- Grelha de CartaoPersonagem: 1 coluna no telemóvel, 2 em tablet, 4 em desktop.
  Dados de exemplo: Monkey D Luffy (Captain, Vivo, ฿ 3.000.000.000), Roronoa Zoro
  (Swordsman, Vivo, ฿ 1.111.000.000), Nami (Navigator, Vivo, ฿ 366.000.000),
  Gol D Roger (Captain, Morto, ฿ 5.564.800.000), e outras com e sem recompensa.
  As personagens aparecem só como avatares com iniciais.
- Frames extra deste ecrã: "A carregar" (navio a balançar + cartões esqueleto),
  "Erro" (garrafa com mensagem: "Não foi possível obter os dados. Erro no pedido: 500"
  + botão "Tentar outra vez"), "Sem resultados" (mapa sem X: "Nenhuma personagem
  corresponde à pesquisa" + "Limpar filtros").
- Rodapé de mar profundo.

2. DETALHE (rota "/personagens/:id")
- Ligação "← Voltar à listagem".
- Duas colunas (uma no telemóvel): à esquerda o CartazProcurado grande ligeiramente
  inclinado (-2°) e preso com um prego desenhado; à direita o nome em Pirata One,
  a etiqueta de estado e uma ficha em pergaminho com Cargo, Idade, Altura e Tripulação,
  cada linha com um ícone desenhado.
- Secção "Fruta do diabo" (só quando existe): cartão com o nome
  (ex.: "Gomu Gomu no Mi"), etiqueta do tipo e a descrição; ilustração genérica de uma
  fruta estranha e brilhante (não copies a fruta da série). Frame alternativa sem
  esta secção.
- Botão primário red-600 "Adicionar à minha lista" / "Remover da minha lista".
- Frames extra: "A carregar" e "Erro: Esta personagem não existe."
```

## Prompt 3 · A minha lista e 404

```text
Usando o mesmo sistema visual e componentes, desenha estes ecrãs em Desktop 1440 px e
Mobile 375 px. Sem emojis e sem arte oficial de One Piece.

3. A MINHA LISTA (rota "/minha-lista")
- Título "A minha tripulação" em Pirata One e resumo "3 personagens · 2 notas".
- Secção "Favoritos": grelha de CartaoPersonagem com botão "Remover" (perigo).
  Estado vazio: baú fechado desenhado, "Ainda não acrescentaste personagens"
  e botão "Ir procurar personagens".
- Secção "Diário de bordo": formulário num cartão de pergaminho com aspecto de
  página de caderno (linhas finas sky-200):
  select "Personagem", Classificacao de 1 a 5 estrelas, textarea "Comentário" com
  contador "0/200" e ajuda "Mínimo 10 caracteres", botão primário "Guardar nota".
  Frames: estado normal, erro de validação (borda red-600 e mensagem por baixo do
  campo) e sucesso (Confirmacao "Nota guardada!" com âncora desenhada).
- Lista "As minhas notas": cada nota é um pequeno pergaminho com avatar, nome,
  estrelas, comentário, data e botão "Remover".

4. PÁGINA NÃO ENCONTRADA (404)
- Ilustração grande: navio pequeno perdido num mar com uma bússola a girar.
- "404" em Bangers enorme, "Esta ilha não está no mapa", texto secundário
  e botão "Voltar ao porto" que leva ao início.
```

## Correspondência com o código

| No Figma | No código | Card |
|---|---|---|
| Cabecalho, LigacaoNav | `components/Cabecalho.tsx` | #2 |
| CartaoPersonagem, Avatar, Recompensa, Carregamento, MensagemErro, MensagemVazia | `components/*.tsx` | #7 |
| Etiqueta | `components/Etiqueta.tsx` | #8 |
| BarraPesquisa | `components/BarraPesquisa.tsx` | #9 |
| FiltroEstados | `components/FiltroEstados.tsx` | #10 |
| BotaoFavorito | `components/BotaoFavorito.tsx` | #14 |
| CampoFormulario, Classificacao, Confirmacao | `components/FormularioNota.tsx` | #16 |
| Detalhe e CartazProcurado | `pages/DetalhePage.tsx` | #3 |
| Ilustrações (navio, mapa, garrafa, bússola, baú) | `src/assets/*.svg` | quem usa |
