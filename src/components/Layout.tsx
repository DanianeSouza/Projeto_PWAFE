import { Outlet } from 'react-router'
import Cabecalho from './Cabecalho'

// Moldura comum a todas as páginas: cabeçalho, conteúdo e rodapé.
// O <Outlet /> é o sítio onde aparece a página da rota actual.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <Cabecalho />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        PWAFE 2026/27 · ISTEC Porto
      </footer>
    </div>
  )
}
