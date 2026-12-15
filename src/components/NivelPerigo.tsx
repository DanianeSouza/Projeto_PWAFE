import { nivelDePerigo } from '../utils/perigo'

type NivelPerigoProps = {
    recompensa: number | null
}

const CORES = ['', 'bg-amber-400', 'bg-orange-500', 'bg-red-600', 'bg-red-800']

// "Lâmina" de perigo: 4 barras que enchem conforme a recompensa (card #22).
// Responsável: Guilherme Gomes.
export default function NivelPerigo({ recompensa }: NivelPerigoProps) {
    const { nivel, texto } = nivelDePerigo(recompensa)

    return (
        <div
            role="img"
            aria-label={`Nível de perigo: ${texto}`}
            className="flex items-center gap-2"
        >
            <div className="flex gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((barra) => (
                    <span
                        key={barra}
                        className={`h-3 w-5 -skew-x-12 rounded-sm border-2 border-stone-800 ${
                            barra <= nivel ? CORES[nivel] : 'bg-white'
                        }`}
                    />
                ))}
            </div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600" aria-hidden="true">
                {texto}
            </span>
        </div>
    )
}
