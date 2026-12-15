import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Carregamento from '../components/Carregamento'
import BotaoFavorito from '../components/BotaoFavorito'
import CartazProcurado from '../components/CartazProcurado'
import Etiqueta from '../components/Etiqueta'
import MensagemErro from '../components/MensagemErro'
import Seccao from '../components/Seccao'
import { obterPersonagem } from '../services/api'
import type { Personagem } from '../types'
import { TEXTO_ESTADO, VARIANTE_ESTADO } from '../utils/estado'

type DetalhePageProps = {
  favoritos: Personagem[]
  aoAlternarFavorito: (personagem: Personagem) => void
}

// Ecrã de detalhe (rota "/personagens/:id").
// Responsável: Daniane Souza (card #3).
export default function DetalhePage({ favoritos, aoAlternarFavorito }: DetalhePageProps) {
  // O id vem do endereço, sempre como texto: "/personagens/12" dá id = "12".
  const { id } = useParams()

  // Os três estados de qualquer pedido (T04): a carregar, erro e dados.
  const [personagem, setPersonagem] = useState<Personagem | null>(null)
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  // Corre sempre que o id muda (dependência [id]): mudar de personagem
  // sem sair do ecrã volta a pedir os dados.
  useEffect(() => {
    const controlador = new AbortController()

    async function carregar() {
      setACarregar(true)
      setErro(null)
      const numero = Number(id)
      try {
        // Um endereço como "/personagens/abc" não é um número: nem vale a pena pedir.
        if (!Number.isInteger(numero) || numero <= 0) {
          throw new Error('Esse endereço não corresponde a nenhuma personagem.')
        }
        const dados = await obterPersonagem(numero, controlador.signal)
        setPersonagem(dados)
      } catch (falha) {
        if (controlador.signal.aborted) return
        setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
      } finally {
        if (!controlador.signal.aborted) setACarregar(false)
      }
    }

    carregar()
    return () => controlador.abort()
  }, [id])

  // Lista de [rótulo, valor] para a ficha. null aparece como "Desconhecido".
  const ficha: [string, string | null][] = personagem
    ? [
        ['Cargo', personagem.cargo],
        ['Idade', personagem.idade],
        ['Altura', personagem.altura],
        ['Tripulação', personagem.tripulacao],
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
              <h1 className="titulo-aventura font-pirata text-5xl leading-none sm:text-6xl">{personagem.nome}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Etiqueta texto={TEXTO_ESTADO[personagem.estado]} variante={VARIANTE_ESTADO[personagem.estado]} />
                {/* O mesmo botão do Guilherme, agora na versão com texto. */}
                <BotaoFavorito
                  naLista={favoritos.some((f) => f.id === personagem.id)}
                  aoCarregar={() => aoAlternarFavorito(personagem)}
                />
              </div>
            </header>

            <Seccao titulo="Ficha">
              <dl className="grid gap-4 sm:grid-cols-2">
                {ficha.map(([rotulo, valor]) => (
                  <div key={rotulo}>
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-stone-500">{rotulo}</dt>
                    <dd className="font-bold">{valor ?? 'Desconhecido'}</dd>
                  </div>
                ))}
              </dl>
            </Seccao>

            {/* Renderização condicional: nem todas as personagens têm fruta do diabo. */}
            {personagem.fruta && (
              <Seccao titulo="Fruta do diabo">
                <p className="font-pirata text-2xl text-stone-900">{personagem.fruta.nome}</p>
                {personagem.fruta.tipo && <Etiqueta texto={personagem.fruta.tipo} variante="destaque" />}
                {personagem.fruta.descricao && <p className="mt-3 text-stone-700">{personagem.fruta.descricao}</p>}
              </Seccao>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
