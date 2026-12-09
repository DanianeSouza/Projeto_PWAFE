import { iniciais } from '../utils/formatar'

type AvatarProps = {
  nome: string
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

export default function Avatar({ nome, tamanho = 'pequeno' }: AvatarProps) {
  return (
    <div
      role="img"
      aria-label={`Avatar de ${nome}`}
      className={`grid shrink-0 place-items-center rounded-full border-[3px] border-stone-800 font-bangers tracking-wider text-white sombra-botao ${corDoNome(nome)} ${TAMANHOS[tamanho]}`}
    >
      {iniciais(nome)}
    </div>
  )
}
