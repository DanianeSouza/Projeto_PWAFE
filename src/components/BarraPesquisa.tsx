type BarraPesquisaProps = {
valor: string
aoMudar: (texto: string) => void
}
// Campo de pesquisa CONTROLADO (T03): o valor vem do pai e cada tecla
// avisa o pai através de aoMudar. O componente não guarda estado nenhum.
export default function BarraPesquisa({ valor, aoMudar }: BarraPesquisaProps) {
return (
<label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl border-2 border-stone-800 bg-sky-50 px-4 focus-within:ring-4 focus-within:ring-sky-200">
{/* Lupa desenhada em SVG (decoração). */}
<svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-sky-700"
fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
<circle cx="10.5" cy="10.5" r="6.5" />
<path d="m15.5 15.5 5 5" />
</svg>
{/* O texto do label existe para os leitores de ecrã, mas não se vê (sr-only). */}
<span className="sr-only">Pesquisar por nome</span>
<input
type="search"
value={valor}
onChange={(evento) => aoMudar(evento.target.value)}
placeholder="Pesquisar pelo nome..."
className="w-full bg-transparent font-bold outline-none placeholder:text-stone-400"
/>
</label>
)
}
