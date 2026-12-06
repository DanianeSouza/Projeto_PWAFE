import type { ReactNode } from 'react'

type SeccaoProps = {
  titulo: string
  children: ReactNode
}

// Moldura reutilizável com título (T02: children).
export default function Seccao({ titulo, children }: SeccaoProps) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">{titulo}</h2>
      {children}
    </section>
  )
}
