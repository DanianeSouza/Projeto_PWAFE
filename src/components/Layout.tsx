import { Outlet } from "react-router";
import Cabecalho from "./Cabecalho";

// Moldura comum a todas as páginas: cabeçalho, conteúdo e rodapé.
// O <Outlet /> é o sítio onde aparece a página da rota atual.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col fundo-nautico font-sans text-stone-800">
      <Cabecalho />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8">
        <Outlet />
      </main>
      <footer className="relative mt-16 bg-blue-950 text-sky-100">
        {/* Onda em SVG por cima do rodapé: é aqui que o mar começa. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="absolute bottom-full left-0 h-12 w-full text-blue-950">
          <path
            fill="currentColor"
            d="M0 42c123 0 123-28 246-28s123 31 246 31 123-35 246-35 123 30 246 30 123-25 246-25 123 27 210 27v22H0Z"
          />
        </svg>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
          <p className="font-pirata text-2xl text-amber-400">
            Enciclopédia One Piece
          </p>
          <p className="mt-1 text-sm text-sky-200">
            Um arquivo de piratas, sonhos e grandes aventuras · PWAFE 2026/27 ·
            ISTEC Porto
          </p>
        </div>
      </footer>
    </div>
  );
}
