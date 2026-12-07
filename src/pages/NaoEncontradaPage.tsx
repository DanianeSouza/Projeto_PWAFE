import { Link } from "react-router";

// Qualquer endereço que não exista cai aqui (rota "*").
export default function NaoEncontradaPage() {
  return (
    <div className="flex flex-col items-center py-12 text-center">
      <p className="font-bangers text-9xl leading-none text-sky-700 [text-shadow:4px_4px_0_var(--color-amber-400)]">
        404
      </p>
      <h1 className="mt-3 titulo-aventura font-pirata text-5xl">
        Esta ilha não está no mapa
      </h1>
      <p className="mt-4 max-w-md text-lg text-stone-600">
        Parece que navegaste para águas desconhecidas. É melhor regressar a um
        porto seguro.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full border-2 border-stone-800 bg-red-600 px-6 py-2 font-extrabold text-white sombra-botao hover:bg-red-700">
        Voltar ao início
      </Link>
    </div>
  );
}
