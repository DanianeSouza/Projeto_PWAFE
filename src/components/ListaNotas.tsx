import type { NotaPessoal } from '../types'

type ListaNotasProps = {
    notas: NotaPessoal[]
    aoRemover: (id: number) => void
}

// Mostra as notas do diário de bordo. Responsável: Guilherme Gomes (card #16).
export default function ListaNotas({ notas, aoRemover }: ListaNotasProps) {
    if (notas.length === 0) {
        return <p className="font-semibold text-stone-600">Ainda não escreveste nenhuma nota.</p>
    }

    return (
        <ul className="space-y-4">
            {notas.map((nota) => (
                <li key={nota.id} className="rounded-xl border-2 border-stone-800 bg-white p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-pirata text-2xl text-stone-900">{nota.nomePersonagem}</p>
                        <p className="text-sm font-bold text-stone-500">{nota.criadaEm}</p>
                    </div>
                    {/* repeat cria a fila de estrelas; o texto para leitores de ecrã vem no aria-label. */}
                    <p
                        className="text-xl text-amber-500"
                        role="img"
                        aria-label={`${nota.classificacao} de 5 estrelas`}
                    >
                        {'★'.repeat(nota.classificacao)}
                        <span className="text-stone-300">{'★'.repeat(5 - nota.classificacao)}</span>
                    </p>
                    <p className="mt-1 text-stone-700">{nota.comentario}</p>
                    <button
                        type="button"
                        onClick={() => aoRemover(nota.id)}
                        className="mt-2 text-sm font-bold text-red-700 underline"
                    >
                        Apagar nota
                    </button>
                </li>
            ))}
        </ul>
    )
}
