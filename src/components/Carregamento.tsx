type CarregamentoProps = {
  texto?: string
}

export default function Carregamento({ texto = 'A consultar os registos...' }: CarregamentoProps) {
  return (
    <div role="status" className="flex flex-col items-center py-20 text-center">
      <div className="relative h-20 w-20 animate-[spin_2.5s_linear_infinite] rounded-full border-[6px] border-dashed border-sky-700">
        <span className="absolute inset-3 rounded-full border-4 border-amber-400" />
      </div>
      <p className="mt-5 font-pirata text-3xl text-stone-900">{texto}</p>
    </div>
  )
}
