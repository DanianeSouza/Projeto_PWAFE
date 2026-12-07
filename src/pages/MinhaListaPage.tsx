import Seccao from "../components/Seccao";

// Ecrã da lista pessoal (rota "/minha-lista").
// Responsável: Guilherme Gomes (cards #13 a #16).
export default function MinhaListaPage() {
  return (
    <div className="space-y-6">
      <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-7xl">
        A minha lista
      </h1>
      <Seccao titulo="Favoritos">
        <p className="text-stone-600">Ainda não acrescentaste personagens.</p>
      </Seccao>
      <Seccao titulo="Notas pessoais">
        <p className="text-stone-600">O formulário vai aparecer aqui.</p>
      </Seccao>
    </div>
  );
}
