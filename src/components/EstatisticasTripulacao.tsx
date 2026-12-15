import type { Personagem } from '../types'
import { formatarRecompensa } from '../utils/formatar'
import { maisProcurados } from '../utils/filtrar'

type EstatisticasTripulacaoProps = {
    tripulacao: Personagem[]
}

// Três números sobre a lista pessoal (card #22), como notas pregadas num quadro.
// Tudo é DERIVADO da lista: nada disto vai para useState, recalcula-se a cada renderização.
// Responsável: Guilherme Gomes.
export default function EstatisticasTripulacao({
    tripulacao,
}: EstatisticasTripulacaoProps) {
    // reduce soma as recompensas; quem não tem recompensa conta como 0.
    const total = tripulacao.reduce((soma, personagem) => soma + (personagem.recompensa ?? 0), 0)
    // Reutiliza a função do Daniel: o primeiro do top 1 é o mais procurado.
    const [maisProcurado] = maisProcurados(tripulacao, 1)
    const vivos = tripulacao.filter((personagem) => personagem.estado === 'vivo').length

    // Cada nota tem a sua cor e uma inclinação diferente, para parecerem pregadas à mão.
    const nota = 'relative border-2 border-stone-800 p-5 pt-7 text-center sombra-papel'
    const rotulo = 'text-xs font-extrabold uppercase tracking-wider text-stone-500'
    const prego = (
        <span
            aria-hidden="true"
            className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full border border-stone-800 bg-red-600"
        />
    )

    return (
        <dl className="grid gap-5 sm:grid-cols-3">
            <div className={`${nota} rotate-1 bg-amber-100`}>
                {prego}
                <dt className={rotulo}>Recompensa total</dt>
                <dd className="mt-1 font-bangers text-3xl tracking-wide text-amber-800">
                    {total > 0 ? formatarRecompensa(total) : '฿ 0'}
                </dd>
            </div>
            <div className={`${nota} -rotate-1 bg-sky-100`}>
                {prego}
                <dt className={rotulo}>Mais procurado</dt>
                <dd className="mt-1 truncate font-pirata text-3xl text-stone-900">
                    {maisProcurado?.nome ?? '—'}
                </dd>
            </div>
            <div className={`${nota} rotate-2 bg-emerald-100`}>
                {prego}
                <dt className={rotulo}>Ainda vivos</dt>
                <dd className="mt-1 font-bangers text-3xl tracking-wide text-emerald-800">
                    {vivos} de {tripulacao.length}
                </dd>
            </div>
        </dl>
    )
}
