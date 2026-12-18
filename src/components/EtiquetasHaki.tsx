import Etiqueta from './Etiqueta'

type EtiquetasHakiProps = {
  haki: string[] // já em português, ex.: ["Observação", "Armamento"]
}

// Os tipos de haki que a personagem domina (dados da API: haki).
// O haki do Rei é raro, por isso aparece a vermelho. Responsável: Guilherme Gomes.
export default function EtiquetasHaki({ haki }: EtiquetasHakiProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {haki.map((tipo) => (
        <li key={tipo}>
          <Etiqueta texto={tipo} variante={tipo === 'Rei' ? 'perigo' : 'aviso'} />
        </li>
      ))}
    </ul>
  )
}
