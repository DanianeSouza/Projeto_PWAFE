import { formatarRecompensa } from '../utils/formatar'

type HistoricoRecompensasProps = {
  valores: number[] // do menor para o maior
}

// Recompensas ao longo do tempo (dados da API: bounties). Cada linha tem uma barra
// com largura proporcional à maior recompensa. Responsável: Daniel Souza.
export default function HistoricoRecompensas({ valores }: HistoricoRecompensasProps) {
  // A maior recompensa é a barra cheia (100%); as outras são uma parte dela.
  const maior = Math.max(...valores)

  return (
    <ol className="space-y-3">
      {valores.map((valor, indice) => (
        <li key={indice}>
          <div className="flex items-baseline justify-between gap-3 text-sm font-bold">
            <span className="text-stone-500">{indice + 1}.ª recompensa</span>
            <span className="font-bangers text-lg tracking-wide text-amber-800">{formatarRecompensa(valor)}</span>
          </div>
          <div className="mt-1 h-3 overflow-hidden rounded-full border-2 border-stone-800 bg-amber-100">
            <div className="h-full bg-amber-500" style={{ width: `${(valor / maior) * 100}%` }} />
          </div>
        </li>
      ))}
    </ol>
  )
}