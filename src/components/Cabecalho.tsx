import { NavLink } from 'react-router'

type LigacaoProps = {
  para: string
  texto: string
}

// O NavLink sabe se a rota está activa: usamos isso para destacar o botão.
function Ligacao({ para, texto }: LigacaoProps) {
  return (
    <NavLink
      to={para}
      end
      className={({ isActive }) =>
        `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          isActive ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'
        }`
      }
    >
      {texto}
    </NavLink>
  )
}

export default function Cabecalho() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <NavLink to="/" className="text-xl font-bold text-slate-900">
          Enciclopédia de Personagens
        </NavLink>
        <nav aria-label="Navegação principal" className="flex gap-2">
          <Ligacao para="/" texto="Personagens" />
          <Ligacao para="/minha-lista" texto="A minha lista" />
        </nav>
      </div>
    </header>
  )
}
