import Seccao from '../components/Seccao'

// Ecrã de listagem (rota "/").
// Dados da API e três estados: Diogo Santos (cards #6 e #7).
// Pesquisa, filtro e contador: Daniel Souza (cards #9 a #11).
export default function ListagemPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Personagens</h1>
      <Seccao titulo="Em construção">
        <p className="text-slate-500">A listagem vai aparecer aqui.</p>
      </Seccao>
    </div>
  )
}
