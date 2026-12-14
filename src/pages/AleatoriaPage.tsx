import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import Carregamento from '../components/Carregamento'
import MensagemErro from '../components/MensagemErro'
import { obterPersonagens } from '../services/api'

// "Lançar a bússola" (rota "/aleatoria", card #23): pede a lista, escolhe uma
// personagem ao acaso e salta para o detalhe dela. Responsável: Daniane Souza.
export default function AleatoriaPage() {
  // useNavigate dá uma função para mudar de rota a partir do código.
  const navegar = useNavigate()
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const controlador = new AbortController()

    async function lancar() {
      try {
        const todas = await obterPersonagens(controlador.signal)
        if (todas.length === 0) throw new Error('Não há personagens para sortear.')
        // Math.random dá um número entre 0 e 1; vezes o tamanho, arredondado para baixo = um índice válido.
        const sorteada = todas[Math.floor(Math.random() * todas.length)]
        // replace: true substitui "/aleatoria" no histórico. Assim, o botão
        // "voltar" do browser não cai outra vez aqui (o que faria novo sorteio).
        navegar(`/personagens/${sorteada.id}`, { replace: true })
      } catch (falha) {
        if (controlador.signal.aborted) return
        setErro(falha instanceof Error ? falha.message : 'Erro desconhecido')
      }
    }

    lancar()
    return () => controlador.abort()
  }, [navegar])

  if (erro) return <MensagemErro mensagem={erro} />
  return <Carregamento texto="A bússola está a girar..." />
}
