type BotaoFavoritoProps = {
    naLista: boolean
    aoCarregar: () => void
    compacto?: boolean
}


// Botão reutilizável para acrescentar ou remover da lista pessoal.
// Usado no CartaoPersonagem (card #14) e na página de detalhe (card #3).
// aria-pressed diz aos leitores de ecrã se o botão está "ligado".
export default function BotaoFavorito({ naLista, aoCarregar, compacto = false }: BotaoFavoritoProps) {
    const texto = naLista ? 'Remover da minha lista' : 'Adicionar à minha lista'
    const cores = naLista ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-white text-stone-800 hover:bg-red-50'


    return (
        <button
            type="button"
            aria-pressed={naLista}
            aria-label={compacto ? texto : undefined}
            onClick={aoCarregar}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-stone-800 font-extrabold sombra-botao transition-colors ${cores} ${
                compacto ? 'h-11 w-11' : 'min-h-11 px-5 py-2 text-sm'
            }`}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill={naLista ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
                <path d="M12 20S4 15.7 4 9.7C4 5.1 9.5 3 12 7c2.5-4 8-1.9 8 2.7 0 6-8 10.3-8 10.3Z" />
            </svg>
            {!compacto && texto}
        </button>
    )
}
