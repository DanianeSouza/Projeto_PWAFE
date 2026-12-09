import { formatarRecompensa } from '../utils/formatar'

type RecompensaProps = {
  valor: number | null
}

export default function Recompensa({ valor }: RecompensaProps) {
  if (valor === null) {
    return <span className="text-sm font-bold text-stone-500">Sem recompensa</span>
  }

  return (
    <span className="font-bangers text-2xl tracking-wide text-amber-700">
      {formatarRecompensa(valor)}
    </span>
  )
}
