import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
<<<<<<< Updated upstream
import Carregamento from '../components/Carregamento'
import BotaoFavorito from '../components/BotaoFavorito'
import CartazProcurado from '../components/CartazProcurado'
import Etiqueta from '../components/Etiqueta'
import MensagemErro from '../components/MensagemErro'
=======
import Avatar from '../components/Avatar'
import Carregamento from '../components/Carregamento'
import Etiqueta from '../components/Etiqueta'
import MensagemErro from '../components/MensagemErro'
import Recompensa from '../components/Recompensa'
>>>>>>> Stashed changes
import Seccao from '../components/Seccao'
import { obterPersonagem } from '../services/api'
import type { Personagem } from '../types'
import { TEXTO_ESTADO, VARIANTE_ESTADO } from '../utils/estado'
<<<<<<< Updated upstream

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
=======
import { primeiraAparicao } from '../utils/formatar'

const FORMATO_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default function DetalhePage() {
  const { id } = useParams()
>>>>>>> Stashed changes
  const [personagem, setPersonagem] = useState<Personagem | null>(null)
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

<<<<<<< Updated upstream
  // Corre sempre que o id muda (dependência [id]): mudar de personagem
  // sem sair do ecrã volta a pedir os dados.
=======
>>>>>>> Stashed changes
  useEffect(() => {
    const controlador = new AbortController()

    async function carregar() {
      setACarregar(true)
      setErro(null)
<<<<<<< Updated upstream
      const numero = Number(id)
      try {
        // Um endereço como "/personagens/abc" não é um número: nem vale a pena pedir.
        if (!Number.isInteger(numero) || numero <= 0) {
          throw new Error('Esse endereço não corresponde a nenhuma personagem.')
        }
        const dados = await obterPersonagem(numero, controlador.signal)
=======
      setPersonagem(null)

      try {
        if (!id || !FORMATO_ID.test(id)) {
          throw new Error('Este endereço não corresponde a nenhuma personagem.')
        }
        const dados = await obterPersonagem(id, controlador.signal)
>>>>>>> Stashed changes
        setPersonagem(dados)
      } catch (falha) {
        if (controlador.signal.aborted) return
        setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
      } finally {
        if (!controlador.signal.aborted) setACarregar(false)
      }
    }

<<<<<<< Updated upstream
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
=======
    void carregar()
    return () => controlador.abort()
  }, [id])

  const ficha = personagem
    ? [
        ['Raça', personagem.raca],
        ['Idade', personagem.idade],
        ['Altura', personagem.altura],
        ['Tripulação', personagem.tripulacao],
        [
          'Primeira aparição',
          primeiraAparicao(personagem.primeiroCapitulo, personagem.primeiroEpisodio),
        ],
>>>>>>> Stashed changes
      ]
    : []

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-block text-sm font-bold text-sky-800 hover:underline">
        ← Voltar à listagem
      </Link>

      {aCarregar && <Carregamento texto="A procurar nos registos da Marinha..." />}
      {!aCarregar && erro && <MensagemErro mensagem={erro} />}
<<<<<<< Updated upstream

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
=======
      {!aCarregar && !erro && personagem && (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,20rem)_1fr]">
          <div className="flex justify-center">
            {personagem.imagem ? (
              <img
                src={personagem.imagem}
                alt={`Retrato de ${personagem.nome}`}
                onError={(evento) => {
                  evento.currentTarget.style.display = 'none'
                }}
                className="max-h-[32rem] w-full rounded-2xl border-2 border-stone-800 bg-amber-50 object-contain p-4 sombra-papel"
              />
            ) : (
              <Avatar nome={personagem.nome} tamanho="grande" />
            )}
          </div>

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
              <div className="mt-4">
                <Etiqueta
                  texto={TEXTO_ESTADO[personagem.estado]}
                  variante={VARIANTE_ESTADO[personagem.estado]}
>>>>>>> Stashed changes
                />
              </div>
            </header>

            <Seccao titulo="Ficha">
<<<<<<< Updated upstream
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
=======
              <dl className="grid gap-5 sm:grid-cols-2">
                {ficha.map(([rotulo, valor]) => (
                  <div key={rotulo}>
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                      {rotulo}
                    </dt>
                    <dd className="mt-1 font-bold">{valor ?? 'Desconhecido'}</dd>
                  </div>
                ))}
                <div>
                  <dt className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                    Recompensa
                  </dt>
                  <dd className="mt-1">
                    <Recompensa valor={personagem.recompensa} />
                  </dd>
                </div>
              </dl>
            </Seccao>

            {personagem.fruta && (
              <Seccao titulo="Fruta do diabo">
                <div className="flex flex-wrap items-center gap-5">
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
                      <p className="text-sm font-bold italic text-stone-500">
                        {personagem.fruta.nomeJapones}
                      </p>
                    )}
                    <div className="mt-2">
                      <Etiqueta texto={personagem.fruta.tipo} variante="destaque" />
                    </div>
                  </div>
                </div>
>>>>>>> Stashed changes
              </Seccao>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
