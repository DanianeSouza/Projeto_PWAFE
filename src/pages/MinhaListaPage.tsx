import { Link } from 'react-router'
import FormularioNota from '../components/FormularioNota'
import GrelhaPersonagens from '../components/GrelhaPersonagens'
import MensagemVazia from '../components/MensagemVazia'
import Seccao from '../components/Seccao'
import type { NotaPessoal, Personagem } from '../types'


type MinhaListaPageProps = {
    favoritos: Personagem[]
    notas: NotaPessoal[]
    aoRemover: (id: number) => void
    aoAdicionarNota: (nota: Omit<NotaPessoal, 'id' | 'criadaEm'>) => void
}


// Ecrã da lista pessoal (rota "/minha-lista").
// Responsável: Guilherme Gomes (cards #13 a #16 e #22).
// Reutiliza a GrelhaPersonagens do Diogo: cada cartão aqui está sempre "na lista",
// por isso carregar no coração remove-o.
export default function MinhaListaPage({
    favoritos,
    notas,
    aoRemover,
    aoAdicionarNota,
}: MinhaListaPageProps) {
    return (
     <div className="space-y-8">
       <header>
         <p className="font-bold uppercase tracking-[0.18em] text-sky-700">A tua tripulação</p>
         <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-7xl">A minha lista</h1>
         <p className="mt-2 font-bold text-stone-600">
           {favoritos.length === 1 ? '1 personagem guardada' : `${favoritos.length} personagens guardadas`}
         </p>
       </header>


       {/* Renderização condicional (T02): lista vazia ou grelha. */}
       {favoritos.length === 0 ? (
         <MensagemVazia titulo="A tua lista está vazia" texto="Carrega no coração de uma personagem para a juntares à tua tripulação.">
           <Link
             to="/"
             className="inline-block rounded-full border-2 border-stone-800 bg-red-600 px-6 py-3 font-extrabold text-white sombra-botao hover:bg-red-700"
           >
             Ir procurar personagens
           </Link>
         </MensagemVazia>
       ) : (
         <GrelhaPersonagens
           personagens={favoritos}
           favoritos={favoritos}
           aoAlternarFavorito={(personagem) => aoRemover(personagem.id)}
         />
       )}

       <Seccao titulo="Escrever uma nota">
         <FormularioNota personagens={favoritos} aoGuardar={aoAdicionarNota} />
       </Seccao>

       <Seccao titulo="As tuas notas">
         {notas.length === 0 ? (
           <p className="text-stone-600">Ainda não guardaste nenhuma nota.</p>
         ) : (
           <ul className="space-y-4">
             {[...notas].reverse().map((nota) => (
               <li
                 key={nota.id}
                 className="rounded-xl border-2 border-stone-800 bg-white p-4 sombra-papel"
               >
                 <div className="flex flex-wrap items-baseline justify-between gap-2">
                   <h3 className="font-pirata text-2xl text-stone-900">{nota.nomePersonagem}</h3>
                   <p className="font-extrabold text-amber-800">{nota.classificacao}/5</p>
                 </div>
                 <p className="mt-2 whitespace-pre-wrap text-stone-700">{nota.comentario}</p>
                 <time
                   className="mt-3 block text-sm text-stone-500"
                   dateTime={nota.criadaEm}
                 >
                   {new Date(nota.criadaEm).toLocaleDateString('pt-PT')}
                 </time>
               </li>
             ))}
           </ul>
         )}
       </Seccao>
     </div>
    )
}
