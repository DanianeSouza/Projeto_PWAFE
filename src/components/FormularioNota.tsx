import { useState, type FormEvent } from 'react'
import type { NotaPessoal, Personagem } from '../types'

type FormularioNotaProps = {
    personagens: Personagem[]
    aoGuardar: (nota: Omit<NotaPessoal, 'id' | 'criadaEm'>) => void
}

type CamposFormulario = {
    personagemId: string
    classificacao: string
    comentario: string
}

type ErrosFormulario = Record<keyof CamposFormulario, string>

const CAMPOS_VAZIOS: CamposFormulario = {
    personagemId: '',
    classificacao: '',
    comentario: '',
}

const ERROS_VAZIOS: ErrosFormulario = {
    personagemId: '',
    classificacao: '',
    comentario: '',
}

export default function FormularioNota({ personagens, aoGuardar }: FormularioNotaProps) {
    const [campos, setCampos] = useState<CamposFormulario>(CAMPOS_VAZIOS)
    const [erros, setErros] = useState<ErrosFormulario>(ERROS_VAZIOS)
    const [notaGuardada, setNotaGuardada] = useState(false)

    function atualizarCampo(campo: keyof CamposFormulario, valor: string) {
        setCampos((atuais) => ({ ...atuais, [campo]: valor }))
        setErros((atuais) => ({ ...atuais, [campo]: '' }))
        setNotaGuardada(false)
    }

    function guardarNota(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()

        const personagem = personagens.find((item) => String(item.id) === campos.personagemId)
        const classificacao = Number(campos.classificacao)
        const novosErros: ErrosFormulario = {
            personagemId: personagem ? '' : 'Escolhe uma personagem da tua lista.',
            classificacao:
                Number.isInteger(classificacao) && classificacao >= 1 && classificacao <= 5
                    ? ''
                    : 'Escolhe uma classificação entre 1 e 5.',
            comentario: campos.comentario.trim() ? '' : 'Escreve um comentário.',
        }

        setErros(novosErros)
        setNotaGuardada(false)

        if (Object.values(novosErros).some(Boolean) || !personagem) {
            return
        }

        aoGuardar({
            personagemId: personagem.id,
            nomePersonagem: personagem.nome,
            classificacao,
            comentario: campos.comentario.trim(),
        })
        setCampos({ ...CAMPOS_VAZIOS })
        setErros({ ...ERROS_VAZIOS })
        setNotaGuardada(true)
    }

    return (
        <form className="space-y-5" noValidate onSubmit={guardarNota}>
            {personagens.length === 0 && (
                <p className="rounded-lg bg-sky-50 p-3 text-sm text-sky-900">
                    Adiciona primeiro uma personagem à tua lista para poderes guardar uma nota.
                </p>
            )}

            <div>
                <label htmlFor="nota-personagem" className="mb-1 block font-bold">
                    Personagem
                </label>
                <select
                    id="nota-personagem"
                    className="w-full rounded-lg border-2 border-stone-700 bg-white px-3 py-2"
                    value={campos.personagemId}
                    onChange={(evento) => atualizarCampo('personagemId', evento.target.value)}
                    aria-invalid={Boolean(erros.personagemId)}
                    aria-describedby={erros.personagemId ? 'erro-nota-personagem' : undefined}
                    required
                >
                    <option value="">Escolhe uma personagem</option>
                    {personagens.map((personagem) => (
                        <option key={personagem.id} value={personagem.id}>
                            {personagem.nome}
                        </option>
                    ))}
                </select>
                {erros.personagemId && (
                    <p id="erro-nota-personagem" role="alert" className="mt-1 text-sm font-bold text-red-700">
                        {erros.personagemId}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="nota-classificacao" className="mb-1 block font-bold">
                    Classificação (1–5)
                </label>
                <select
                    id="nota-classificacao"
                    className="w-full rounded-lg border-2 border-stone-700 bg-white px-3 py-2"
                    value={campos.classificacao}
                    onChange={(evento) => atualizarCampo('classificacao', evento.target.value)}
                    aria-invalid={Boolean(erros.classificacao)}
                    aria-describedby={erros.classificacao ? 'erro-nota-classificacao' : undefined}
                    required
                >
                    <option value="">Escolhe uma classificação</option>
                    {[1, 2, 3, 4, 5].map((valor) => (
                        <option key={valor} value={valor}>
                            {valor}
                        </option>
                    ))}
                </select>
                {erros.classificacao && (
                    <p id="erro-nota-classificacao" role="alert" className="mt-1 text-sm font-bold text-red-700">
                        {erros.classificacao}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="nota-comentario" className="mb-1 block font-bold">
                    Comentário
                </label>
                <textarea
                    id="nota-comentario"
                    className="min-h-28 w-full rounded-lg border-2 border-stone-700 bg-white px-3 py-2"
                    value={campos.comentario}
                    onChange={(evento) => atualizarCampo('comentario', evento.target.value)}
                    aria-invalid={Boolean(erros.comentario)}
                    aria-describedby={erros.comentario ? 'erro-nota-comentario' : undefined}
                    required
                />
                {erros.comentario && (
                    <p id="erro-nota-comentario" role="alert" className="mt-1 text-sm font-bold text-red-700">
                        {erros.comentario}
                    </p>
                )}
            </div>

            <button
                type="submit"
                className="rounded-full border-2 border-stone-800 bg-red-600 px-6 py-3 font-extrabold text-white sombra-botao hover:bg-red-700"
            >
                Guardar nota
            </button>

            {notaGuardada && (
                <p role="status" aria-live="polite" className="font-bold text-green-800">
                    Nota guardada!
                </p>
            )}
        </form>
    )
}
