import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Carregamento from '../components/Carregamento'
import BotaoFavorito from '../components/BotaoFavorito'
import CartazProcurado from '../components/CartazProcurado'
import Etiqueta from '../components/Etiqueta'
import HistoricoRecompensas from '../components/HistoricoRecompensas'
import EtiquetasHaki from '../components/EtiquetasHaki'
import ListaAfiliacoes from '../components/ListaAfiliacoes'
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

// Formato de um UUID: 8-4-4-4-12 caracteres hexadecimais.
const FORMATO_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// Ecrã de detalhe (rota "/personagens/:id").
// Responsável: Daniane Souza (card #3).
export default function DetalhePage({ favoritos, aoAlternarFavorito }: DetalhePageProps) {
  // O id vem do endereço, como texto: "/personagens/7cc1d5ca-..." dá id = "7cc1d5ca-...".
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
      try {
        // Os ids da API são códigos (UUID) como "7cc1d5ca-fb8c-46d4-b521-521fc7b28b3c".
        // Um endereço como "/personagens/abc" não tem esse formato: nem vale a pena pedir.
        if (!id || !FORMATO_ID.test(id)) {
          throw new Error('Esse endereço não corresponde a nenhuma personagem.')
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

    carregar()
    return () => controlador.abort()
  }, [id])

  // Lista de [rótulo, valor] para a ficha. null aparece como "Desconhecido".
  const ficha: [string, string | null][] = personagem
    ? [
        ['Raça', personagem.raca],
        ['Idade', personagem.idade],
        ['Altura', personagem.altura],
        ['Aniversário', personagem.aniversario],
        ['Tipo de sangue', personagem.tipoSangue],
        ['Tripulação', personagem.tripulacao],
        ['Primeira aparição', primeiraAparicao(personagem.primeiroCapitulo, personagem.primeiroEpisodio)],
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
              {/* Nome original em japonês (só aparece se a API o tiver). */}
              {personagem.nomeJapones && (
                <p className="mt-2 text-base font-bold text-stone-500">{personagem.nomeJapones}</p>
              )}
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

            {/* Só as personagens que dominam haki têm esta secção. */}
            {personagem.haki.length > 0 && (
              <Seccao titulo="Haki">
                <EtiquetasHaki haki={personagem.haki} />
              </Seccao>
            )}

            {personagem.afiliacoes.length > 0 && (
              <Seccao titulo="Afiliações">
                <ListaAfiliacoes afiliacoes={personagem.afiliacoes} />
              </Seccao>
            )}

            {/* Só faz sentido mostrar o histórico quando houve mais do que uma recompensa. */}
            {personagem.historicoRecompensas.length > 1 && (
              <Seccao titulo="Recompensas ao longo do tempo">
                <HistoricoRecompensas valores={personagem.historicoRecompensas} />
              </Seccao>
            )}

            {/* Renderização condicional: nem todas as personagens têm fruta do diabo. */}
            {personagem.fruta && (
              <Seccao titulo="Fruta do diabo">
                <div className="flex items-center gap-5">
                  {/* A imagem da fruta também vem da API. */}
                  {personagem.fruta.imagem && (
                    <img
                      src={personagem.fruta.imagem}
                      alt={`Imagem da ${personagem.fruta.nome}`}
                      // Se a imagem não carregar, esconde-a (em vez de mostrar o ícone de imagem partida).
                      onError={(evento) => (evento.currentTarget.style.display = 'none')}
                      className="h-24 w-24 shrink-0 object-contain"
                    />
                  )}
                  <div>
                    <p className="font-pirata text-2xl text-stone-900">{personagem.fruta.nome}</p>
                    {personagem.fruta.nomeJapones && (
                      <p className="mb-2 text-sm font-bold italic text-stone-500">{personagem.fruta.nomeJapones}</p>
                    )}
                    {personagem.fruta.tipo && <Etiqueta texto={personagem.fruta.tipo} variante="destaque" />}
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
