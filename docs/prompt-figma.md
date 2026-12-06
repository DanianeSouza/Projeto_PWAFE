# Prompt para o Figma

Para colar no Figma (Figma Make ou First Draft). O estilo parte do que o professor usou nas aulas e nas fichas: fundo `slate-50`, cartões brancos `rounded-2xl` com sombra suave, etiquetas em pílula (`rounded-full`), botão activo `slate-800` e grelhas `grid-cols-1 sm:grid-cols-2`. Por cima dessa base vai um toque náutico discreto, para lembrar One Piece sem copiar nada da série. Assim, o design passa directamente para classes do Tailwind v4.

> A API não tem fotografias das personagens. Por isso, o design usa **avatares com as iniciais do nome**. Não se desenham personagens da série: além de serem obra protegida, o código não as teria para mostrar.

---

```text
Cria o design de uma aplicação web responsiva chamada "Enciclopédia One Piece".
É um trabalho académico em React + Tailwind CSS v4. Usa APENAS valores da paleta e da
escala padrão do Tailwind e dá às cores e estilos os nomes do Tailwind
(ex.: slate-50, sky-700, rounded-2xl, shadow-sm). Interface em português de Portugal.
Não desenhes personagens, logótipos nem arte da série One Piece: o tema é só sugerido
por pormenores náuticos (bússola, ondas, mapa, papel de recompensa).

DADOS DE CADA PERSONAGEM (é isto que a API devolve e que o ecrã pode mostrar)
- nome (ex.: "Monkey D Luffy", "Roronoa Zoro", "Nami")
- estado: Vivo, Morto ou Desconhecido
- cargo (ex.: "Captain", "Swordsman", "Navigator"), pode faltar
- idade (ex.: "19 anos") e altura (ex.: "174cm"), podem faltar
- recompensa em berries (ex.: ฿ 3.000.000.000), pode não ter
- tripulação (ex.: "The Chapeau de Paille crew"), pode faltar
- fruta do diabo, opcional: nome (ex.: "Gomu Gomu no Mi"), tipo (Paramecia, Zoan, Logia)
  e uma descrição de 1 a 3 frases
NÃO há fotografias: cada personagem é representada por um AVATAR com as iniciais.

ESTILO
- Limpo, claro e profissional, com um ar de "diário de bordo".
- Fundo da página: slate-50. Superfícies: branco, rounded-2xl, shadow-sm,
  borda slate-200 quando for preciso separar.
- Texto: títulos slate-900 (bold), corpo slate-800, secundário slate-500.
- Cor principal: sky-700 (mar) para ligações, foco e acções secundárias; sky-100 para fundos.
- Cor de destaque: amber-500/amber-100 (ouro, recompensas) usada com moderação.
- Botão primário e navegação activa: fundo slate-800, texto branco, rounded-full.
- Botões secundários: fundo slate-100, texto slate-700, rounded-full.
- Botão de perigo (remover): texto red-700, fundo red-50.
- Etiquetas de estado (pílulas rounded-full, px-3 py-1, text-xs semibold):
  Vivo = emerald-100/emerald-700, Morto = red-100/red-700, Desconhecido = slate-100/slate-600.
  Etiqueta de tipo de fruta: Paramecia = violet-100/violet-700, Zoan = amber-100/amber-800,
  Logia = sky-100/sky-700.
- Avatar: círculo (rounded-full) com as 2 iniciais em branco, bold; a cor de fundo vem de
  uma lista fixa (sky-600, emerald-600, amber-600, rose-600, violet-600, teal-600)
  escolhida pelo id da personagem. Tamanhos: pequeno 56 px (cartão), grande 128 px (detalhe).
- Recompensa: texto com o símbolo ฿, fonte tabular, amber-700, bold; se não houver,
  "Sem recompensa" em slate-400.
- Tipografia: Inter (sans-serif do sistema). Escala: text-3xl títulos de página,
  text-lg títulos de secção, text-base corpo, text-sm metadados.
- Espaçamentos na escala de 4 px (p-4, p-6, gap-4, gap-6). Contentor máximo max-w-6xl.
- Acessibilidade: contraste AA, foco visível (anel sky-500), rótulos visíveis em todos os campos.
- Pormenor temático: uma faixa fina com ondas (SVG simples, sky-100) por baixo do cabeçalho,
  e um ícone de bússola ao lado do título. Nada mais.

ECRÃS (cria cada um em Desktop 1440 px e Mobile 375 px)

1. Listagem (rota "/")
   - Cabeçalho branco com borda inferior: à esquerda o ícone de bússola e
     "Enciclopédia One Piece"; à direita a navegação em pílulas "Personagens" (activa)
     e "A minha lista (3)". No telemóvel o título fica por cima da navegação.
   - Título "Personagens" e, por baixo, "24 de 786 personagens".
   - Barra de ferramentas num cartão branco: campo de pesquisa com rótulo
     "Pesquisar por nome" e ícone de lupa; botões-filtro em pílula
     "Todos" (activo), "Vivo", "Morto", "Desconhecido"; botão "Ordenar A–Z"
     e ligação "Limpar filtros". No telemóvel tudo empilha em coluna.
   - Grelha de cartões: 1 coluna no telemóvel, 2 em tablet, 4 em desktop.
     Cartão (branco, rounded-2xl): avatar pequeno à esquerda; à direita o nome (semibold)
     e o cargo (slate-500); por baixo a etiqueta de estado, a tripulação (text-sm,
     uma linha com reticências) e a recompensa. Botão de ícone "Adicionar à lista"
     (estrela ou âncora; versão activa preenchida, "Na lista"). O cartão inteiro é
     clicável (hover: shadow-md e borda sky-200).
   - Variantes deste ecrã, como frames separadas:
     a) A carregar: 8 cartões esqueleto (skeleton) em slate-200 e o texto
        "A carregar personagens…".
     b) Erro: caixa red-100 com texto red-800 "Não foi possível obter os dados.
        Erro no pedido: 500" e botão "Tentar outra vez".
     c) Sem resultados: ícone de bússola em slate-300, "Nenhuma personagem
        corresponde à pesquisa" e ligação "Limpar filtros".

2. Detalhe (rota "/personagens/:id")
   - Ligação "← Voltar à listagem" em sky-700.
   - Cartão grande em duas colunas (no telemóvel uma só):
     à esquerda, um "cartaz de recompensa" estilizado e genérico: fundo amber-50,
     borda amber-200, avatar grande, o nome em maiúsculas e a recompensa em destaque;
     à direita, o nome em text-3xl, a etiqueta de estado e uma lista de definições
     (Cargo, Idade, Altura, Tripulação).
   - Secção "Fruta do diabo" (só existe se a personagem tiver): nome, etiqueta do tipo
     e descrição. Variante sem fruta: a secção não aparece.
   - Botão primário "Adicionar à minha lista" / estado alternativo "Remover da minha lista".
   - Variantes: a carregar (esqueleto) e erro ("Esta personagem não existe.").

3. A minha lista (rota "/minha-lista")
   - Título "A minha lista" e resumo "3 personagens · 2 notas".
   - Secção "Favoritos": a mesma grelha de cartões, com botão "Remover" em cada um.
     Estado vazio: ícone de âncora, "Ainda não acrescentaste personagens" e
     botão "Ver personagens".
   - Secção "Nova nota pessoal" (formulário num cartão branco):
     select "Personagem" (só as da lista), grupo de classificação de 1 a 5 (estrelas),
     textarea "Comentário" com contador "0/200" e ajuda "Mínimo 10 caracteres",
     botão primário "Guardar nota".
     Mostra o estado de erro de validação (borda red-500 e mensagem red-700 por baixo
     do campo) e a confirmação (faixa emerald-100/emerald-800 "Nota guardada!").
   - Secção "As minhas notas": cartões com avatar pequeno, nome, estrelas, comentário,
     data e botão "Remover".

4. Página não encontrada (404)
   - Cartão centrado: bússola grande em slate-300, "404", "Esta rota não está no mapa",
     texto secundário e botão "Voltar ao início".

COMPONENTES (cria como componentes do Figma, com variantes)
- Cabecalho (desktop/mobile), LigacaoNav (activa/inactiva)
- Avatar (pequeno/grande; 6 cores)
- CartaoPersonagem (normal/hover/na lista; com e sem recompensa)
- Etiqueta (vivo, morto, desconhecido, paramecia, zoan, logia, normal)
- Recompensa (com valor/sem recompensa)
- BotaoFavorito (fora da lista/na lista)
- BarraPesquisa (vazio/preenchido/foco), FiltroEstados (cada opção activa)
- Botao (primário, secundário, perigo; normal/hover/desactivado)
- Carregamento (skeleton), MensagemErro, MensagemVazia
- CampoFormulario (normal/foco/erro), Classificacao (0 a 5 estrelas), Confirmacao
- Seccao (cartão branco com título), CartazRecompensa

Organiza o ficheiro em páginas: "Estilos" (cores, tipografia, espaçamentos com os
nomes do Tailwind), "Componentes" e "Ecrãs". Usa Auto Layout em tudo.
Usa dados de exemplo realistas (nomes, cargos e recompensas como nos exemplos acima).
```

## Correspondência com o código

| No Figma | No código | Card |
|---|---|---|
| Cabecalho, LigacaoNav | `components/Cabecalho.tsx` | #2 |
| CartaoPersonagem, Avatar, Recompensa, Carregamento, MensagemErro | `components/*.tsx` | #7 |
| Etiqueta | `components/Etiqueta.tsx` | #8 |
| BarraPesquisa | `components/BarraPesquisa.tsx` | #9 |
| FiltroEstados | `components/FiltroEstados.tsx` | #10 |
| BotaoFavorito | `components/BotaoFavorito.tsx` | #14 |
| CampoFormulario, Classificacao, Confirmacao | `components/FormularioNota.tsx` | #16 |
| Detalhe e CartazRecompensa | `pages/DetalhePage.tsx` | #3 |
