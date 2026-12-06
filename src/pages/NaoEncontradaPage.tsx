import { Link } from 'react-router'

// Qualquer endereço que não exista cai aqui (rota "*").
export default function NaoEncontradaPage() {
  return (
    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
      <p className="text-5xl font-bold text-slate-300">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Página não encontrada</h1>
      <p className="mt-2 text-slate-500">O endereço que procuras não existe.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-slate-800 px-5 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Voltar ao início
      </Link>
    </div>
  )
}
