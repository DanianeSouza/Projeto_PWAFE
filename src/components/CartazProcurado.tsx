import { useState } from 'react'
import type { Personagem } from '../types'
import Avatar from './Avatar'
import Recompensa from './Recompensa'

type CartazProcuradoProps = {
  personagem: Personagem
}

// Cartaz "PROCURADO" do ecrã de detalhe (card #3). Desenho original: papel envelhecido,
// letras grandes e a recompensa em destaque. Responsável: Daniane Souza.
export default function CartazProcurado({ personagem }: CartazProcuradoProps) {
  const [erroImagem, setErroImagem] = useState(false)

  return (
    <figure className="relative mx-auto w-full max-w-sm -rotate-2 rounded-sm border-2 border-stone-800 bg-amber-100 p-6 pt-9 text-center sombra-cartaz transition-transform hover:rotate-0">
      {/* O prego que segura o cartaz (só decoração). */}
      <span aria-hidden="true" className="absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-stone-800 bg-stone-500" />
      <p className="font-bangers text-5xl leading-none tracking-wider text-stone-900 sm:text-6xl">PROCURADO</p>
      <div className="my-5 grid min-h-56 place-items-center rounded-sm border-2 border-stone-800 bg-amber-50 p-4">
        {personagem.imagem && !erroImagem ? (
          <img
            src={personagem.imagem}
            alt={`Retrato de ${personagem.nome}`}
            onError={() => setErroImagem(true)}
            className="max-h-64 w-full object-contain"
          />
        ) : (
          <Avatar nome={personagem.nome} tamanho="grande" />
        )}
      </div>
      <figcaption>
        <p className="font-pirata text-4xl leading-tight text-stone-900">{personagem.nome}</p>
        <p className="mt-2 font-bangers text-xl tracking-widest text-red-700">VIVO OU MORTO</p>
        <div className="mt-3 border-t-2 border-dashed border-stone-500 pt-3">
          <Recompensa valor={personagem.recompensa} />
        </div>
      </figcaption>
    </figure>
  )
}
