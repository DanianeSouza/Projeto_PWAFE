import { Link } from 'react-router'
import EstatisticasTripulacao from '../components/EstatisticasTripulacao'
import FormularioNota from '../components/FormularioNota'
import GrelhaPersonagens from '../components/GrelhaPersonagens'
import ListaNotas from '../components/ListaNotas'
import MensagemVazia from '../components/MensagemVazia'
import Seccao from '../components/Seccao'
import type { NotaPessoal, Personagem } from '../types'

type MinhaListaPageProps = {
    favoritos: Personagem[]
    aoRemover: (id: number) => void
    notas: NotaPessoal[]
    aoGuardarNota: (nota: NotaPessoal) => void
    aoRemoverNota: (id: number) => void
}

// Ecrã da lista pessoal (rota "/minha-lista").
// Responsável: Guilherme Gomes (cards #13 a #16 e #22).
// Reutiliza a GrelhaPersonagens do Diogo: cada cartão aqui está sempre "na lista",
// por isso carregar no coração remove-o.
export default function MinhaListaPage({
    favoritos,
    aoRemover,
    notas,
    aoGuardarNota,
    aoRemoverNota,
}: MinhaListaPageProps) {
    return (
        <div className="space-y-8">
            <header>
                <p className="font-bold uppercase tracking-[0.18em] text-sky-700">A tua tripulação</p>
                <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-7xl">A minha lista</h1>
                <p className="mt-2 font-bold text-stone-600">
                    {favoritos.length === 1
                        ? '1 personagem guardada'
                        : `${favoritos.length} personagens guardadas`}
                </p>
            </header>

            {/* Renderização condicional (T02): lista vazia ou grelha. */}
            {favoritos.length === 0 ? (
                <MensagemVazia
                    titulo="A tua lista está vazia"
                    texto="Carrega no coração de uma personagem para a juntares à tua tripulação."
                >
                    <Link
                        to="/"
                        className="inline-block rounded-full border-2 border-stone-800 bg-red-600 px-6 py-3 font-extrabold text-white sombra-botao hover:bg-red-700"
                    >
                        Ir procurar personagens
                    </Link>
                </MensagemVazia>
            ) : (
                <>
                    <EstatisticasTripulacao tripulacao={favoritos} />
                    <GrelhaPersonagens
                        personagens={favoritos}
                        favoritos={favoritos}
                        aoAlternarFavorito={(personagem) => aoRemover(personagem.id)}
                    />
                </>
            )}

            <Seccao titulo="Diário de bordo">
                <FormularioNota personagens={favoritos} aoGuardar={aoGuardarNota} />
            </Seccao>

            <Seccao titulo="As minhas notas">
                <ListaNotas notas={notas} aoRemover={aoRemoverNota} />
            </Seccao>
        </div>
    )
}
