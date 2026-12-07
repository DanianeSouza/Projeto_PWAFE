import type { ReactNode } from "react";

type SeccaoProps = {
  titulo: string;
  children: ReactNode;
};

// Moldura reutilizável com título (T02: children), em "papel de pergaminho".
export default function Seccao({ titulo, children }: SeccaoProps) {
  return (
    <section className="rounded-2xl border-2 border-stone-800 bg-amber-50 p-6 sombra-papel sm:p-8">
      <h2 className="mb-4 font-pirata text-4xl text-stone-900">{titulo}</h2>
      {children}
    </section>
  );
}
