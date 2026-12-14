import { useState, type FormEvent } from 'react'
import type { NotaPessoal, Personagem } from '../types'

type FormularioNotaProps = {
    personagens: Personagem[]
    aoGuardar: (nota: NotaPessoal) => void
}

type Erros = {
    personagem?: string
    classificacao?: string
    comentario?: string
}

const MINIMO = 10
const MAXIMO = 200

// Formulário controlado (PL03): cada campo tem o seu estado e o React é a "fonte da verdade".
// Responsável: Guilherme Gomes (card #16).
export default function FormularioNota({ personagens, aoGuardar }: FormularioNotaProps) {
    const [personagemId, setPersonagemId] = useState('')
    const [classificacao, setClassificacao] = useState(0)
    const [comentario, setComentario] = useState('')
    const [erros, setErros] = useState<Erros>({})
    const [guardada, setGuardada] = useState(false)

    function validar(): Erros {
        const novos: Erros = {}
        if (personagemId === '') novos.personagem = 'Escolhe uma personagem.'
        if (classificacao === 0) novos.classificacao = 'Dá entre 1 e 5 estrelas.'
        const tamanho = comentario.trim().length
        if (tamanho < MINIMO) novos.comentario = `Escreve pelo menos ${MINIMO} caracteres.`
        if (tamanho > MAXIMO) novos.comentario = `No máximo ${MAXIMO} caracteres.`
        return novos
    }

    function submeter(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        const novos = validar()
        setErros(novos)
        setGuardada(false)
        if (Object.keys(novos).length > 0) return

        const escolhida = personagens.find((personagem) => personagem.id === Number(personagemId))
        if (!escolhida) return

        aoGuardar({
            id: Date.now(),
            personagemId: escolhida.id,
            nomePersonagem: escolhida.nome,
            classificacao,
            comentario: comentario.trim(),
            criadaEm: new Date().toLocaleDateString('pt-PT'),
        })

        // Limpa o formulário depois de guardar.
        setPersonagemId('')
        setClassificacao(0)
        setComentario('')
        setGuardada(true)
    }

    const campo = 'w-full rounded-xl border-2 border-stone-800 bg-white px-4 py-3 font-semibold'

    return (
        <form onSubmit={submeter} noValidate className="space-y-5">
            <div>
                <label htmlFor="nota-personagem" className="mb-1 block font-extrabold">
                    Personagem
                </label>
                <select
                    id="nota-personagem"
                    value={personagemId}
                    onChange={(evento) => setPersonagemId(evento.target.value)}
                    className={campo}
                >
                    <option value="">Escolhe da tua lista...</option>
                    {personagens.map((personagem) => (
                        <option key={personagem.id} value={personagem.id}>
                            {personagem.nome}
                        </option>
                    ))}
                </select>
                {erros.personagem && (
                    <p className="mt-1 text-sm font-bold text-red-700">{erros.personagem}</p>
                )}
            </div>

            <fieldset>
                <legend className="mb-1 font-extrabold">Classificação</legend>
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((valor) => (
                        <label key={valor} className="cursor-pointer">
                            <input
                                type="radio"
                                name="classificacao"
                                value={valor}
                                checked={classificacao === valor}
                                onChange={() => setClassificacao(valor)}
                                className="sr-only"
                            />
                            <span
                                className={`text-3xl ${valor <= classificacao ? 'text-amber-500' : 'text-stone-300'}`}
                                aria-hidden="true"
                            >
                                ★
                            </span>
                            <span className="sr-only">
                                {valor} {valor === 1 ? 'estrela' : 'estrelas'}
                            </span>
                        </label>
                    ))}
                </div>
                {erros.classificacao && (
                    <p className="mt-1 text-sm font-bold text-red-700">{erros.classificacao}</p>
                )}
            </fieldset>

            <div>
                <label htmlFor="nota-comentario" className="mb-1 block font-extrabold">
                    Comentário
                </label>
                <textarea
                    id="nota-comentario"
                    rows={3}
                    value={comentario}
                    onChange={(evento) => setComentario(evento.target.value)}
                    className={campo}
                />
                <p className="text-right text-sm text-stone-500">
                    {comentario.trim().length}/{MAXIMO}
                </p>
                {erros.comentario && (
                    <p className="text-sm font-bold text-red-700">{erros.comentario}</p>
                )}
            </div>

            <button
                type="submit"
                className="rounded-full border-2 border-stone-800 bg-red-600 px-6 py-3 font-extrabold text-white sombra-botao hover:bg-red-700"
            >
                Guardar nota
            </button>
            {guardada && (
                <p role="status" className="font-bold text-emerald-700">
                    Nota guardada!
                </p>
            )}
        </form>
    )
}
