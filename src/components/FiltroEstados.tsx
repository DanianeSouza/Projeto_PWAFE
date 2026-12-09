import type { FiltroEstado } from "../types";
import { TEXTO_ESTADO } from "../utils/estado";
type FiltroEstadosProps = {
  ativo: FiltroEstado;
  aoEscolher: (filtro: FiltroEstado) => void;
};
// As opções vêm do tipo fechado FiltroEstado: não há strings soltas.
const OPCOES: FiltroEstado[] = ["todos", "vivo", "morto", "desconhecido"];
function textoDe(opcao: FiltroEstado): string {
  return opcao === "todos" ? "Todos" : TEXTO_ESTADO[opcao];
}
// Grupo de botões em pílula. aria-pressed diz aos leitores de ecrã qual está ativo.
export default function FiltroEstados({
  ativo,
  aoEscolher,
}: FiltroEstadosProps) {
  return (
    <div
      role="group"
      aria-label="Filtrar por estado"
      className="flex gap-2 overflow-x-auto pb-1"
    >
      {OPCOES.map((opcao) => (
        <button
          key={opcao}
          type="button"
          aria-pressed={ativo === opcao}
          onClick={() => aoEscolher(opcao)}
          className={`shrink-0 rounded-full border-2 border-stone-800 px-4 py-2 text-sm font-extrabold transition-colors ${
            ativo === opcao
              ? "bg-sky-700 text-white"
              : "bg-white text-stone-800 hover:bg-sky-50"
          }`}
        >
          {textoDe(opcao)}
        </button>
      ))}
    </div>
  );
}
