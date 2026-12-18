import type { Afiliacao } from '../types'
import Etiqueta from './Etiqueta'

type ListaAfiliacoesProps = {
  afiliacoes: Afiliacao[]
}

// Todos os grupos a que a personagem pertence ou pertenceu (dados da API: affiliations).
// As atuais aparecem primeiro, a azul; as antigas a cinzento, com "ex-". Responsável: Daniel Souza.
export default function ListaAfiliacoes({ afiliacoes }: ListaAfiliacoesProps) {
  const atuais = afiliacoes.filter((a) => a.atual)
  const antigas = afiliacoes.filter((a) => !a.atual)

  return (
    <ul className="flex flex-wrap gap-2">
      {atuais.map((a) => (
        <li key={a.nome}>
          <Etiqueta texto={a.nome} variante="destaque" />
        </li>
      ))}
      {antigas.map((a) => (
        <li key={a.nome}>
          <Etiqueta texto={`ex-${a.nome}`} />
        </li>
      ))}
    </ul>
  )
}