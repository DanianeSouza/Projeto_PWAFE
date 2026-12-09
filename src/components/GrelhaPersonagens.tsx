import type { Personagem } from '../types'
import CartaoPersonagem from './CartaoPersonagem'

type GrelhaPersonagensProps = {
  personagens: Personagem[]
}

export default function GrelhaPersonagens({ personagens }: GrelhaPersonagensProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {personagens.map((personagem) => (
        <CartaoPersonagem key={personagem.id} personagem={personagem} />
      ))}
    </div>
  )
}
