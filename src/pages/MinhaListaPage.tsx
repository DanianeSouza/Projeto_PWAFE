import Seccao from '../components/Seccao'
import type { Personagem } from '../types'


type MinhaListaPageProps = {
    favoritos: Personagem[]
    aoRemover: (id: number) => void
}


// Ecrã da lista pessoal (rota "/minha-lista").
// Responsável: Guilherme Gomes (cards #13 a #16 e #22).
// Versão provisória: uma lista simples. O ecrã final é o card #15.
export default function MinhaListaPage({ favoritos, aoRemover }: MinhaListaPageProps) {
    return (
        <div className="space-y-8">
          <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-7xl">A minha lista</h1>
          <Seccao titulo="Favoritos">
            <ul className="space-y-2">
              {favoritos.map((p) => (
                 <li key={p.id} className="flex items-center justify-between gap-2 font-bold">
                    {p.nome}
                    <button type="button" onClick={() => aoRemover(p.id)} className="text-sm font-bold text-red-700 underline">
                      Remover
                    </button>
                 </li>
              ))}
            </ul>
          </Seccao>
        </div>
    )
}
