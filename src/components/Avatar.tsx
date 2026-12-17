import { useState } from 'react'
import { iniciais } from '../utils/formatar'

type AvatarProps = {
  nome: string
  imagem?: string | null // URL do retrato que vem da API
  tamanho?: 'pequeno' | 'grande'
}

const CORES = [
  'bg-sky-600',
  'bg-red-500',
  'bg-amber-500',
  'bg-emerald-600',
  'bg-violet-600',
  'bg-rose-500',
]

const TAMANHOS = {
  pequeno: 'h-16 w-16 text-2xl',
  grande: 'h-40 w-40 text-6xl',
}

function corDoNome(nome: string): string {
  let soma = 0
  for (const letra of nome) soma += letra.charCodeAt(0)
  return CORES[soma % CORES.length]
}

// Retrato da personagem. Se a API não tiver imagem, ou se a imagem não carregar,
// mostra as iniciais num círculo colorido.
export default function Avatar({ nome, imagem, tamanho = 'pequeno' }: AvatarProps) {
  // Guarda o URL da imagem que falhou (onError), para mostrar as iniciais no lugar dela.
  const [falhou, setFalhou] = useState<string | null>(null)
  const classes = `shrink-0 rounded-full border-[3px] border-stone-800 sombra-botao ${TAMANHOS[tamanho]}`

  if (imagem && falhou !== imagem) {
    return (
      <img
        src={imagem}
        alt={`Retrato de ${nome}`}
        loading="lazy"
        onError={() => setFalhou(imagem)}
        className={`${classes} bg-amber-100 object-cover object-top`}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`Avatar de ${nome}`}
      className={`${classes} grid place-items-center font-bangers tracking-wider text-white ${corDoNome(nome)}`}
    >
      {iniciais(nome)}
    </div>
  )
}
