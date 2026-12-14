import type { Personagem } from '../types'
import CartaoPersonagem from './CartaoPersonagem'


type GrelhaPersonagensProps = {
    personagens: Personagem[]
    favoritos: Personagem[]
    aoAlternarFavorito: (personagem: Personagem) => void
}


// Grelha responsiva: 1 coluna no telemóvel, 2 em sm:, 3 em lg: e 4 em xl:.
// A key vem dos dados (o id), nunca do índice (T02).
export default function GrelhaPersonagens({ personagens, favoritos, aoAlternarFavorito }: GrelhaPersonagensProps) {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
         {personagens.map((personagem) => (
           <CartaoPersonagem
               key={personagem.id}
               personagem={personagem}
               naLista={favoritos.some((f) => f.id === personagem.id)}
               aoAlternar={() => aoAlternarFavorito(personagem)}
           />
         ))}
        </div>
    )
}
