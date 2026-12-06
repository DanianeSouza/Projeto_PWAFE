import { Link, useParams } from "react-router";
import Seccao from "../components/Seccao";

// Ecrã de detalhe (rota "/personagens/:id").
// Responsável: Daniane Souza (card #3).
export default function DetalhePage() {
  // O id vem do endereço, como texto. Vai ser convertido com Number(id).
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm font-medium text-sky-800 hover:underline">
        ← Voltar à listagem
      </Link>
      <Seccao titulo={`Personagem ${id}`}>
        <p className="text-stone-600">O detalhe vai aparecer aqui.</p>
      </Seccao>
    </div>
  );
}
