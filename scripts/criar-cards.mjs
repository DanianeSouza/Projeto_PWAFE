// Cria as etiquetas e os cards (issues) no GitHub a partir de scripts/cards.json,
// atribui cada card ao responsável e junta-o ao GitHub Project.
//
// Requisitos: GitHub CLI (https://cli.github.com)
//   gh auth login
//   gh auth refresh -s project
//
// 1. Preenche scripts/responsaveis.json com o utilizador GitHub de cada colega
//    (todos têm de ter aceitado o convite para o repositório).
// 2. Na pasta do projeto:
//      node scripts/criar-cards.mjs "Enciclopédia One Piece"
//    (o texto entre aspas é o nome do Project no GitHub; sem ele, só cria as issues)

import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const projeto = process.argv[2]
const ler = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'))
const cards = ler('./cards.json')
const contas = ler('./responsaveis.json')

const cores = {
  estrutura: '334155',
  api: '0369a1',
  interface: '7c3aed',
  'pesquisa-filtro': 'b45309',
  'lista-pessoal': '047857',
  documentação: '64748b',
  revisão: 'be123c',
}

function gh(args) {
  return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
}

for (const [nome, cor] of Object.entries(cores)) {
  try {
    gh(['label', 'create', nome, '--color', cor, '--force'])
    console.log(`Etiqueta: ${nome}`)
  } catch (e) {
    console.error(`Falhou a etiqueta ${nome}: ${e.stderr ?? e.message}`)
  }
}

for (const c of cards) {
  const corpo = [
    `**Responsável:** ${c.resp}`,
    `**Ramo:** \`${c.ramo}\``,
    `**Prazo:** ${c.prazo}`,
    c.dep ? `**Depende de:** ${c.dep}` : null,
    '',
    '### Descrição',
    c.desc,
    '',
    '### Critérios de aceitação',
    ...c.aceite.map((a) => `- [ ] ${a}`),
    '',
    '### Antes do pull request',
    '- [ ] `npm run build` sem erros',
    '- [ ] Sei explicar e alterar todo o código deste card',
  ]
    .filter((linha) => linha !== null)
    .join('\n')

  const args = ['issue', 'create', '--title', `#${c.n} · ${c.titulo}`, '--body', corpo, '--label', c.label]

  const pessoas = c.resp === 'Todos' ? Object.keys(contas) : [c.resp]
  for (const p of pessoas) {
    if (contas[p]) args.push('--assignee', contas[p])
  }
  if (projeto) args.push('--project', projeto)

  try {
    const url = gh(args).trim()
    console.log(`Card #${c.n}: ${url}`)
  } catch (e) {
    console.error(`Falhou o card #${c.n}: ${e.stderr ?? e.message}`)
  }
}
