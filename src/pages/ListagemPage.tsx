import { useEffect, useState } from 'react'
import BarraPesquisa from '../components/BarraPesquisa'
import Carregamento from '../components/Carregamento'
import FiltroEstados from '../components/FiltroEstados'
import GrelhaPersonagens from '../components/GrelhaPersonagens'
import MaisProcurados from '../components/MaisProcurados'
import MensagemErro from '../components/MensagemErro'
import MensagemVazia from '../components/MensagemVazia'
import { obterPersonagens } from '../services/api'
import type { FiltroEstado, Personagem } from '../types'
import { filtrarPersonagens, maisProcurados, ordenarPorNome, type Ordem } from '../utils/filtrar'


type ListagemPageProps = {
    favoritos: Personagem[]
    aoAlternarFavorito: (personagem: Personagem) => void
}


// Quantos cartões aparecem de cada vez (card #20).
const POR_PAGINA = 24


// Ecrã de listagem (rota "/").
// Dados da API, três estados e "Mostrar mais": Diogo Santos (cards #6 e #20).
// Pesquisa, filtro, contador, ordenação e "Mais procurados": Daniel Souza.
export default function ListagemPage({ favoritos, aoAlternarFavorito }: ListagemPageProps) {
    // Os três estados de um pedido (T04).
    const [personagens, setPersonagens] = useState<Personagem[]>([])
    const [aCarregar, setACarregar] = useState(true)
    const [erro, setErro] = useState('')


    // Quantos cartões estão visíveis agora. Cada clique em "Mostrar mais" soma 24.
    const [quantos, setQuantos] = useState(POR_PAGINA)


    // O que o utilizador escreveu na pesquisa (card #9).
    const [pesquisa, setPesquisa] = useState('')
    // O estado escolhido no filtro (card #10).
    const [filtro, setFiltro] = useState<FiltroEstado>('todos')
    // A ordem da lista (card #12).
    const [ordem, setOrdem] = useState<Ordem>('original')


    // Corre quando o ecrã aparece. Array vazio: só uma vez.
    // (Em desenvolvimento corre duas vezes por causa do StrictMode.)
    useEffect(() => {
     const controlador = new AbortController()


     async function carregar() {
       try {
         // Uma linha: o componente não sabe o endereço nem o formato da API.
         const dados = await obterPersonagens(controlador.signal)
         setPersonagens(dados)
       } catch (falha) {
         // Se fomos nós a cancelar, não é um erro para mostrar.
         if (controlador.signal.aborted) return
         setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
       } finally {
         if (!controlador.signal.aborted) setACarregar(false)
       }
     }


     carregar()


     // Limpeza: cancela o pedido se o ecrã desaparecer antes da resposta.
     return () => controlador.abort()
    }, [])


    // A lista visível e o contador são CALCULADOS a cada desenho,
    // nunca guardados em estado (T03: "não guardes o que podes calcular").
    const visiveis = ordenarPorNome(filtrarPersonagens(personagens, pesquisa, filtro), ordem)


    // slice devolve um array NOVO só com os primeiros "quantos" (não altera o original).
    const mostradas = visiveis.slice(0, quantos)
    const haMais = visiveis.length > quantos


    // Quando a pesquisa ou o filtro mudam, voltamos a mostrar só os primeiros 24 resultados.
    function mudarPesquisa(texto: string) {
        setPesquisa(texto)
        setQuantos(POR_PAGINA)
    }


    function mudarFiltro(novo: FiltroEstado) {
        setFiltro(novo)
        setQuantos(POR_PAGINA)
    }


    // Cada clique passa para a ordem seguinte: original -> A-Z -> Z-A -> original.
    function trocarOrdem() {
        setOrdem((atual) => (atual === 'original' ? 'az' : atual === 'az' ? 'za' : 'original'))
    }


    // Volta tudo ao início: pesquisa vazia, filtro "todos" e ordem original.
    function limparFiltros() {
        setPesquisa('')
        setFiltro('todos')
        setOrdem('original')
        setQuantos(POR_PAGINA)
    }


    // Só mostramos "Limpar filtros" quando há alguma coisa para limpar.
    const haFiltros = pesquisa !== '' || filtro !== 'todos' || ordem !== 'original'


    const textoOrdem: Record<Ordem, string> = { original: 'Ordenar A–Z', az: 'Ordenar Z–A', za: 'Ordem original' }


    return (
        <div className="space-y-8">
          <div>
            <p className="font-bold uppercase tracking-[0.18em] text-sky-700">Registos da Grande Rota</p>
            <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-7xl">Personagens</h1>
          </div>


          {aCarregar && <Carregamento />}


          {!aCarregar && erro !== '' && <MensagemErro mensagem={erro} />}


          {!aCarregar && erro === '' && (
            <>
              {/* O pódio usa a lista COMPLETA: não muda com a pesquisa nem com o filtro. */}
              <MaisProcurados top={maisProcurados(personagens, 3)} />


              <section className="rounded-2xl border-2 border-stone-800 bg-white p-4 sombra-papel sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  <BarraPesquisa valor={pesquisa} aoMudar={mudarPesquisa} />
                  <FiltroEstados ativo={filtro} aoEscolher={mudarFiltro} />
                  <button
                    type="button"
                    onClick={trocarOrdem}
                    className={`shrink-0 rounded-full border-2 border-stone-800 px-5 py-2 text-sm font-extrabold ${
                      ordem === 'original' ? 'bg-white hover:bg-amber-50' : 'bg-amber-400'
                    }`}
                  >
                    {textoOrdem[ordem]}
                  </button>
                </div>
              </section>


              {/* aria-live: o leitor de ecrã anuncia o número quando muda. */}
              <div className="flex flex-wrap items-center gap-3">
                <p aria-live="polite" className="rounded-full bg-amber-400 px-4 py-2 font-extrabold text-stone-900">
                  {visiveis.length} de {personagens.length} personagens
                </p>
                {haFiltros && (
                  <button
                    type="button"
                    onClick={limparFiltros}
                    className="font-bold text-sky-800 underline decoration-2 underline-offset-4 hover:text-sky-950"
                  >
                    Limpar filtros
                  </button>
                )}
              </div>


              {visiveis.length === 0 ? (
                <MensagemVazia
                  titulo="Nenhum pirata encontrado"
                  texto="Nenhuma personagem corresponde à pesquisa e ao filtro escolhidos."
                >
                  <button
                    type="button"
                    onClick={limparFiltros}
                    className="rounded-full border-2 border-stone-800 bg-red-600 px-5 py-2 font-extrabold text-white sombra-botao hover:bg-red-700"
                  >
                    Limpar filtros
                  </button>
                </MensagemVazia>
              ) : (
                <GrelhaPersonagens
                  personagens={mostradas}
                  favoritos={favoritos}
                  aoAlternarFavorito={aoAlternarFavorito}
                />
              )}


              {haMais && (
                <div className="mt-6 flex flex-col items-center">
                  {/* A "corda" de onde pende a etiqueta (só decoração). */}
                  <span aria-hidden="true" className="h-8 w-0.5 bg-amber-900" />
                  <button
                    type="button"
                    onClick={() => setQuantos((atual) => atual + POR_PAGINA)}
                    className="forma-etiqueta relative -rotate-2 border-2 border-stone-800 bg-amber-400 px-10 py-4 font-black text-stone-900 transition-transform hover:rotate-0 hover:scale-105"
                  >
                    Mostrar mais {POR_PAGINA}
                  </button>
                  <p className="mt-4 text-sm font-extrabold text-stone-600">
                    A mostrar {mostradas.length} de {visiveis.length}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
    )
}
