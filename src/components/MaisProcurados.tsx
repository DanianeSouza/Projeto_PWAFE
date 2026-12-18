import { Link } from "react-router";
import type { Personagem } from "../types";
import { formatarRecompensa } from "../utils/formatar";
import Avatar from "./Avatar";
type MaisProcuradosProps = {
  top: Personagem[]; // as 3 maiores recompensas, por ordem (1.º, 2.º, 3.º)
};
// Cada degrau do pódio, pela posição (0 = 1.º lugar): altura da tábua e tom da madeira.
// O número vai sem "º": a letra Bangers não tem esse símbolo e desenhava-o como um zero ("1.0").
const DEGRAUS = [
  { lugar: "1", altura: "h-40", cor: "bg-amber-800" },
  { lugar: "2", altura: "h-28", cor: "bg-amber-700" },
  { lugar: "3", altura: "h-24", cor: "bg-amber-600" },
];
// O 1.º lugar fica ao centro: 2.º, 1.º, 3.º (classes order- do Tailwind).
const ORDEM = ["order-2", "order-1", "order-3"];
// Pódio "Os Mais Procurados" (card #21), em tábuas de madeira.
export default function MaisProcurados({ top }: MaisProcuradosProps) {
  if (top.length === 0) return null;
  return (
    <section
      aria-labelledby="titulo-procurados"
      className="rounded-[2rem] border-2 border-stone-800 bg-sky-200/80 px-4 pt-7 sombra-papel
sm:px-8"
    >
      <div className="text-center">
        <p className="font-bold uppercase tracking-[0.2em] text-sky-800">
          Quadro de honra
        </p>
        <h2
          id="titulo-procurados"
          className="titulo-aventura font-pirata text-4xl sm:text-5xl"
        >
          Os Mais Procurados
        </h2>
      </div>
      <ol className="mt-8 flex items-end justify-center gap-2 sm:gap-5">
        {top.map((p, i) => (
          <li key={p.id} className={`${ORDEM[i]} w-1/3 max-w-56`}>
            <Link
              to={`/personagens/${p.id}`}
              className="group flex flex-col items-center text-center"
            >
              <Avatar nome={p.nome} imagem={p.imagem} />
              <span className="mt-2 max-w-full truncate font-pirata text-lg sm:text-2xl">
                {p.nome}
              </span>
              <span className="font-bangers text-sm tracking-wide text-amber-800 sm:text-xl">
                {p.recompensa === null
                  ? "Sem recompensa"
                  : formatarRecompensa(p.recompensa)}
              </span>
              {/* A tábua: quanto melhor o lugar, mais alta. Cresce um pouco ao passar o rato.
               */}
              <div
                className={`${DEGRAUS[i].altura} ${DEGRAUS[i].cor} madeira mt-2 flex w-full
justify-center border-x-2 border-t-2 border-stone-800 pt-3 text-white transition-all group-hover:pt-5`}
              >
                <span className="font-bangers text-4xl">
                  {DEGRAUS[i].lugar}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}