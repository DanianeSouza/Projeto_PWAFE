import type { VarianteEtiqueta } from '../utils/estado'

type EtiquetaProps = {
  texto: string
  variante?: VarianteEtiqueta
}

const CORES: Record<VarianteEtiqueta, [string, string]> = {
  normal: ['border-stone-600 bg-stone-200 text-stone-700', 'bg-stone-500'],
  sucesso: ['border-emerald-700 bg-emerald-100 text-emerald-800', 'bg-emerald-600'],
  perigo: ['border-red-700 bg-red-100 text-red-800', 'bg-red-600'],
  aviso: ['border-amber-700 bg-amber-100 text-amber-900', 'bg-amber-500'],
  destaque: ['border-sky-700 bg-sky-100 text-sky-800', 'bg-sky-600'],
}

export default function Etiqueta({ texto, variante = 'normal' }: EtiquetaProps) {
  const [pilula, bolinha] = CORES[variante]

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-extrabold ${pilula}`}>
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${bolinha}`} />
      {texto}
    </span>
  )
}
