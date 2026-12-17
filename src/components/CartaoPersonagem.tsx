import { Link } from 'react-router'
import type { Personagem } from '../types'
import { TEXTO_ESTADO, VARIANTE_ESTADO } from '../utils/estado'
import Avatar from './Avatar'
import BotaoFavorito from './BotaoFavorito'
import Etiqueta from './Etiqueta'
import NivelPerigo from './NivelPerigo'
import Recompensa from './Recompensa'


type CartaoPersonagemProps = {
    personagem: Personagem
    naLista: boolean
    aoAlternar: () => void
}


// Cartão de uma personagem, em "pergaminho". O nome é a ligação para o detalhe.
// Usado na listagem (rota "/") e na lista pessoal (rota "/minha-lista").
export default function CartaoPersonagem({ personagem, naLista, aoAlternar }: CartaoPersonagemProps) {
    return (
     <article className="flex min-h-80 flex-col rounded-2xl border-2 border-stone-800 bg-amber-50 p-5 sombra-papel transition-all duration-200 hover:-translate-y-1 hover:-rotate-1 hover:shadow-[8px_9px_0_var(--color-stone-800)]">
        <div className="flex items-start justify-between gap-2">
         <Avatar nome={personagem.nome} imagem={personagem.imagem} />
         <BotaoFavorito naLista={naLista} aoCarregar={aoAlternar} compacto />
        </div>


        <Link to={`/personagens/${personagem.id}`} className="mt-4 block hover:underline">
         <h3 className="font-pirata text-3xl leading-tight text-stone-900">{personagem.nome}</h3>
        </Link>
        {personagem.raca && <p className="mt-1 text-sm font-bold text-stone-500">{personagem.raca}</p>}


        <div className="mt-3">
         <Etiqueta texto={TEXTO_ESTADO[personagem.estado]} variante={VARIANTE_ESTADO[personagem.estado]} />
        </div>


        {/* mt-auto empurra este bloco para o fundo do cartão: todos ficam alinhados. */}
        <dl className="mt-auto border-t-2 border-dashed border-stone-400 pt-4">
         <dt className="text-xs font-extrabold uppercase tracking-wider text-stone-500">Tripulação</dt>
         <dd className="truncate text-sm font-bold">{personagem.tripulacao ?? 'Sem tripulação'}</dd>
         <dt className="mt-3 text-xs font-extrabold uppercase tracking-wider text-stone-500">Recompensa</dt>
         <dd>
           <Recompensa valor={personagem.recompensa} />
         </dd>
         <dt className="sr-only">Perigo</dt>
         <dd className="mt-2">
           <NivelPerigo recompensa={personagem.recompensa} />
         </dd>
        </dl>
      </article>
    )
}
