import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import BotaoFavorito from '../components/BotaoFavorito'
import Carregamento from '../components/Carregamento'
import CartazProcurado from '../components/CartazProcurado'
import Etiqueta from '../components/Etiqueta'
import MensagemErro from '../components/MensagemErro'
import Seccao from '../components/Seccao'
import { obterPersonagem } from '../services/api'
import type { Personagem } from '../types'
import { TEXTO_ESTADO, VARIANTE_ESTADO } from '../utils/estado'
import { primeiraAparicao } from '../utils/formatar'

type DetalhePageProps = {
  favoritos: Personagem[]
  aoAlternarFavorito: (personagem: Personagem) => void
}

const FORMATO_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
// Formato de um UUID: 8-4-4-4-12 caracteres hexadecimais.

// Ecrã de detalhe (rota "/personagens/:id").
// Responsável: Daniane Souza (card #3).
export default function DetalhePage({ favoritos, aoAlternarFavorito }: DetalhePageProps) {
  const { id } = useParams()
  const [personagem, setPersonagem] = useState<Personagem | null>(null)
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const controlador = new AbortController()

    async function carregar() {
      setACarregar(true)
      setErro(null)
      setPersonagem(null)

      try {
        if (!id || !FORMATO_ID.test(id)) {
          throw new Error('Este endereço não corresponde a nenhuma personagem.')
        }
        const dados = await obterPersonagem(id, controlador.signal)
        setPersonagem(dados)
      } catch (falha) {
        if (controlador.signal.aborted) return
        setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
      } finally {
        if (!controlador.signal.aborted) setACarregar(false)
      }
    }

    void carregar()
    return () => controlador.abort()
  }, [id])

  const ficha: [string, string | null][] = personagem
    ? [
        ['Raça', personagem.raca],
        ['Idade', personagem.idade],
        ['Altura', personagem.altura],
        ['Tripulação', personagem.tripulacao],
        [
          'Primeira aparição',
          primeiraAparicao(personagem.primeiroCapitulo, personagem.primeiroEpisodio),
        ],
      ]
    : []

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-block text-sm font-bold text-sky-800 hover:underline">
        ← Voltar à listagem
      </Link>

      {aCarregar && <Carregamento texto="A procurar nos registos da Marinha..." />}
      {!aCarregar && erro && <MensagemErro mensagem={erro} />}

      {!aCarregar && !erro && personagem && (
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,24rem)_1fr]">
          <CartazProcurado personagem={personagem} />

          <div className="space-y-6">
            <header>
              <h1 className="titulo-aventura font-pirata text-5xl leading-none text-stone-900 sm:text-6xl">
                {personagem.nome}
              </h1>
              {personagem.nomeJapones && (
                <p className="mt-2 text-base font-bold text-stone-500">
                  {personagem.nomeJapones}
                </p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Etiqueta
                  texto={TEXTO_ESTADO[personagem.estado]}
                  variante={VARIANTE_ESTADO[personagem.estado]}
                />
                <BotaoFavorito
                  naLista={favoritos.some((favorito) => favorito.id === personagem.id)}
                  aoCarregar={() => aoAlternarFavorito(personagem)}
                />
              </div>
            </header>

            <Seccao titulo="Ficha">
              <dl className="grid gap-4 sm:grid-cols-2">
                {ficha.map(([rotulo, valor]) => (
                  <div key={rotulo}>
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                      {rotulo}
                    </dt>
                    <dd className="font-bold">{valor ?? 'Desconhecido'}</dd>
                  </div>
                ))}
              </dl>
            </Seccao>

            {personagem.fruta && (
              <Seccao titulo="Fruta do diabo">
                <div className="flex items-center gap-5">
                  {/* A imagem da fruta também vem da API. */}
                  {personagem.fruta.imagem && (
                    <img
                      src={personagem.fruta.imagem}
                      alt={`Imagem da ${personagem.fruta.nome}`}
                      onError={(evento) => {
                        evento.currentTarget.style.display = 'none'
                      }}
                      className="h-24 w-24 shrink-0 object-contain"
                    />
                  )}
                  <div>
                    <p className="font-pirata text-2xl text-stone-900">{personagem.fruta.nome}</p>
                    {personagem.fruta.nomeJapones && (
                      <p className="mb-2 text-sm font-bold italic text-stone-500">
                        {personagem.fruta.nomeJapones}
                      </p>
                    )}
                    <Etiqueta texto={personagem.fruta.tipo} variante="destaque" />
                  </div>
                </div>
              </Seccao>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
