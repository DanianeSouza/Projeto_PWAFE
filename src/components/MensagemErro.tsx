type MensagemErroProps = {
  mensagem: string
}

export default function MensagemErro({ mensagem }: MensagemErroProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border-2 border-stone-800 bg-amber-50 px-8 py-12 text-center sombra-papel"
    >
      <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-stone-800 bg-red-100 text-red-700">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3 2.8 20h18.4L12 3Z" />
          <path d="M12 9v5m0 3h.01" />
        </svg>
      </span>
      <h2 className="mt-5 font-pirata text-3xl text-stone-900">Mar revolto!</h2>
      <p className="mt-2 text-stone-700">Não foi possível obter os dados. {mensagem}</p>
    </div>
  )
}
