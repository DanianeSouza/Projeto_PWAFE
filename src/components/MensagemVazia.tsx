import type { ReactNode } from 'react'
type MensagemVaziaProps = {
titulo: string
texto?: string
children?: ReactNode // opcional: um botão ou uma ligação por baixo do texto
}
// Mensagem para quando não há nada para mostrar (pesquisa sem resultados, lista vazia).
export default function MensagemVazia({ titulo, texto, children }: MensagemVaziaProps) {
return (
<div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border-2 border-stone-800 bg-amber-50 px-8 py-12 text-center sombra-papel">
<span className="grid h-16 w-16 place-items-center rounded-full border-2 border-stone-800
bg-sky-100 text-sky-700">
<svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="none"
stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
<circle cx="10.5" cy="10.5" r="6.5" />
<path d="m15.5 15.5 5 5" />
</svg>
</span>
<h2 className="mt-5 font-pirata text-3xl text-stone-900">{titulo}</h2>
{texto && <p className="mt-2 text-stone-600">{texto}</p>}
{children && <div className="mt-6">{children}</div>}
</div>
)
}
