import { useEffect, useState } from 'react'
import Carregamento from '../components/Carregamento'
import GrelhaPersonagens from '../components/GrelhaPersonagens'
import MensagemErro from '../components/MensagemErro'
import { obterPersonagens } from '../services/api'
import type { Personagem } from '../types'

// Dados da API, três estados e "Mostrar mais": Diogo Santos (cards #6 e #20).
// Pesquisa, filtro e contador: Daniel Souza.
const POR_PAGINA = 24

export default function ListagemPage() {
  const [personagens, setPersonagens] = useState<Personagem[]>([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')
  const [quantos, setQuantos] = useState(POR_PAGINA)

  useEffect(() => {
    const controlador = new AbortController()

    async function carregar() {
      try {
        const dados = await obterPersonagens(controlador.signal)
        setPersonagens(dados)
      } catch (falha) {
        if (controlador.signal.aborted) return
        setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
      } finally {
        if (!controlador.signal.aborted) setACarregar(false)
      }
    }

    void carregar()
    return () => controlador.abort()
  }, [])

  const mostradas = personagens.slice(0, quantos)
  const haMais = personagens.length > quantos

  return (
    <div className="space-y-8">
      <div>
        <p className="font-bold uppercase tracking-[0.18em] text-sky-700">
          Registos da Grande Rota
        </p>
        <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-7xl">
          Personagens
        </h1>
      </div>

      {aCarregar && <Carregamento />}
      {!aCarregar && erro !== '' && <MensagemErro mensagem={erro} />}
      {!aCarregar && erro === '' && (
        <>
          <GrelhaPersonagens personagens={mostradas} />
          {haMais && (
            <div className="mt-6 flex flex-col items-center">
              <span aria-hidden="true" className="h-8 w-0.5 bg-amber-900" />
              <button
                type="button"
                onClick={() => setQuantos((atual) => atual + POR_PAGINA)}
                className="forma-etiqueta relative -rotate-2 border-2 border-stone-800 bg-amber-400 px-10 py-4 font-black text-stone-900 transition-transform hover:rotate-0 hover:scale-105"
              >
                Mostrar mais {POR_PAGINA}
              </button>
              <p className="mt-4 text-sm font-extrabold text-stone-600">
                A mostrar {mostradas.length} de {personagens.length}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
