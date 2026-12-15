import { Link, NavLink } from 'react-router'

type LigacaoProps = {
  para: string
  texto: string
}

// O NavLink sabe se a rota está ativa: usamos isso para pintar o botão de vermelho.
function Ligacao({ para, texto }: LigacaoProps) {
  return (
    <NavLink
      to={para}
      end
      className={({ isActive }) =>
        `rounded-full border-2 border-stone-800 px-5 py-2 text-sm font-extrabold sombra-botao ${
          isActive ? 'bg-red-600 text-white' : 'bg-amber-50 text-stone-800 hover:bg-amber-100'
        }`
      }
    >
      {texto}
    </NavLink>
  )
}

type CabecalhoProps = {
  totalFavoritos: number
}

export default function Cabecalho({ totalFavoritos }: CabecalhoProps) {
  return (
    <header className="border-b-2 border-stone-800 bg-sky-500">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          {/* Bússola desenhada em SVG (aria-hidden: é só decoração). */}
          <span className="grid h-11 w-11 -rotate-6 place-items-center rounded-full border-2 border-stone-800 bg-amber-400 sombra-botao">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
            </svg>
          </span>
          <span className="font-pirata text-3xl leading-none text-stone-900">Enciclopédia One Piece</span>
        </NavLink>
        <nav aria-label="Navegação principal" className="flex flex-wrap gap-2">
          <Ligacao para="/" texto="Personagens" />
          {/* O número vem do App (estado levantado) e muda sempre que a lista muda. */}
          <Ligacao para="/minha-lista" texto={`A minha lista (${totalFavoritos})`} />
          {/* Link e não NavLink: "/aleatoria" nunca fica ativa, salta logo para um detalhe. */}
          <Link
            to="/aleatoria"
            className="inline-flex items-center gap-2 rounded-full border-2 border-stone-800 bg-amber-400 px-5 py-2 text-sm font-black text-stone-900 sombra-botao transition-transform hover:-translate-y-0.5"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
            </svg>
            Lançar a bússola
          </Link>
        </nav>
      </div>
    </header>
  )
}
