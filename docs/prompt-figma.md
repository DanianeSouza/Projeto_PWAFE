# Prompt para o Figma

Para colar no Figma (Figma Make ou First Draft). O estilo segue o que o professor usou nas aulas e nas fichas: fundo `slate-50`, cartões brancos `rounded-2xl` com sombra suave, etiquetas em pílula (`rounded-full`), destaque escuro `slate-800` no botão activo e grelhas `grid-cols-1 sm:grid-cols-2`. Assim, o design passa directamente para classes do Tailwind v4, sem inventar cores nem medidas.

> Quando o grupo escolher a API, troquem **[UNIVERSO]** pelo nome da série ou jogo e ajustem os nomes dos estados, se forem outros.

---

```text
Cria o design de uma aplicação web responsiva chamada "Enciclopédia de Personagens"
(universo: [UNIVERSO]). É um trabalho académico em React + Tailwind CSS v4, por isso
usa APENAS valores da paleta e da escala padrão do Tailwind, e nomeia as cores e
estilos com os nomes do Tailwind (ex.: slate-50, sky-700, rounded-2xl, shadow-sm).
Interface em português de Portugal.

ESTILO
- Limpo, claro, profissional e amigável; nada de gradientes fortes nem efeitos 3D.
- Fundo da página: slate-50. Superfícies: branco, rounded-2xl, shadow-sm,
  borda slate-200 quando for preciso separar.
- Texto: títulos slate-900 (bold), corpo slate-800, secundário slate-500.
- Cor de destaque: sky-700 (ligações, foco, acções secundárias) e sky-100 (fundos de etiquetas).
- Botão primário e item de navegação activo: fundo slate-800, texto branco, rounded-full.
- Botões secundários: fundo slate-100, texto slate-700, rounded-full.
- Botão de perigo (remover): texto red-700, fundo red-50.
- Etiquetas de estado (pílulas rounded-full, px-3 py-1, texto pequeno e semibold):
  Vivo = emerald-100/emerald-700, Morto = red-100/red-700,
  Desconhecido = slate-100/slate-600, outras = sky-100/sky-700.
- Tipografia: Inter (sans-serif do sistema). Escala: text-3xl títulos de página,
  text-lg títulos de secção, text-base corpo, text-sm etiquetas e metadados.
- Espaçamentos na escala de 4 px (p-4, p-6, gap-4, gap-6). Contentor máximo max-w-6xl.
- Imagens das personagens: placeholders neutros quadrados (aspect-square, rounded-xl),
  sem desenhar personagens reais de nenhuma série.
- Acessibilidade: contraste AA, foco visível (anel sky-500), todos os campos com rótulo visível.

ECRÃS (cria cada um em Desktop 1440 px e Mobile 375 px)

1. Listagem (rota "/")
   - Cabeçalho branco com borda inferior: à esquerda "Enciclopédia de Personagens";
     à direita a navegação em pílulas "Personagens" (activa) e "A minha lista (3)".
     No telemóvel o título fica por cima da navegação.
   - Título "Personagens" e, por baixo, o texto "20 de 20 personagens".
   - Barra de ferramentas num cartão branco: campo de pesquisa com rótulo
     "Pesquisar por nome" e ícone de lupa; grupo de botões-filtro em pílula
     "Todos" (activo), "Vivo", "Morto", "Desconhecido"; botão "Ordenar A–Z"
     e ligação "Limpar filtros". No telemóvel tudo empilha em coluna.
   - Grelha de cartões: 1 coluna no telemóvel, 2 em tablet, 4 em desktop.
     Cartão: imagem quadrada, nome (semibold), etiqueta de estado, espécie e origem
     em slate-500, e botão de ícone/coração "Adicionar à lista" (versão activa:
     "Na lista", preenchido). O cartão inteiro é clicável (estado hover: shadow-md).
   - Variantes deste ecrã, como frames separadas:
     a) A carregar: 8 cartões esqueleto (skeleton) em slate-200 e o texto "A carregar personagens…".
     b) Erro: caixa red-100 com texto red-800 "Erro no pedido: 404" e botão "Tentar outra vez".
     c) Sem resultados: ilustração simples ou ícone, "Nenhuma personagem corresponde
        à pesquisa" e ligação "Limpar filtros".

2. Detalhe (rota "/personagens/:id")
   - Ligação "← Voltar à listagem" em sky-700.
   - Cartão grande: imagem à esquerda (no telemóvel em cima), à direita o nome em text-3xl,
     a etiqueta de estado e uma lista de definições (Espécie, Origem, Género, Primeira aparição).
   - Botão primário "Adicionar à minha lista" / estado alternativo "Remover da minha lista".
   - Variantes: a carregar e erro ("Personagem não encontrada"), como no ecrã 1.

3. A minha lista (rota "/minha-lista")
   - Título "A minha lista" e resumo "3 personagens · 2 notas".
   - Secção "Favoritos": a mesma grelha de cartões, com botão "Remover" em cada um.
     Estado vazio: "Ainda não acrescentaste personagens" + botão "Ver personagens".
   - Secção "Nova nota pessoal" (formulário num cartão branco):
     select "Personagem", grupo de classificação 1 a 5 (estrelas ou botões),
     textarea "Comentário" com contador "0/200" e ajuda "Mínimo 10 caracteres",
     botão primário "Guardar nota".
     Mostra também o estado de erro de validação (borda red-500 e mensagem red-700
     por baixo do campo) e a confirmação de sucesso (faixa emerald-100/emerald-800
     "Nota guardada!").
   - Secção "As minhas notas": lista de cartões com nome da personagem, estrelas,
     comentário e data, cada um com botão "Remover".

4. Página não encontrada (404)
   - Cartão centrado: "404" grande em slate-300, "Página não encontrada",
     texto secundário e botão "Voltar ao início".

COMPONENTES (cria como componentes do Figma, com variantes)
- Cabecalho (desktop/mobile)
- LigacaoNav (activa/inactiva)
- CartaoPersonagem (normal/hover/na lista)
- Etiqueta (variante: vivo, morto, desconhecido, normal)
- BotaoFavorito (fora da lista/na lista)
- BarraPesquisa (vazio/preenchido/foco)
- FiltroEstados (com cada opção activa)
- Botao (primário, secundário, perigo; normal/hover/desactivado)
- Carregamento (skeleton), MensagemErro, MensagemVazia
- CampoFormulario (normal/foco/erro) e Confirmacao
- Seccao (cartão branco com título)

Organiza o ficheiro em páginas: "Estilos" (cores, tipografia, espaçamentos com os
nomes do Tailwind), "Componentes" e "Ecrãs". Usa Auto Layout em tudo.
```
