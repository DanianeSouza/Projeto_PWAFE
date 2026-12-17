import { useState } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import DetalhePage from './pages/DetalhePage'
import ListagemPage from './pages/ListagemPage'
import MinhaListaPage from './pages/MinhaListaPage'
import AleatoriaPage from './pages/AleatoriaPage'
import NaoEncontradaPage from './pages/NaoEncontradaPage'
import type { NotaPessoal, Personagem } from './types'


// As três rotas obrigatórias do enunciado: listagem, detalhe e lista pessoal.
// O estado da lista pessoal vive AQUI, no pai comum das páginas, e desce por
// props, porque o enunciado não permite Context API (T03: levantar o estado).
export default function App() {
    // Lista pessoal (card #13). Fica em memória: ao recarregar a página, perde-se.
    const [favoritos, setFavoritos] = useState<Personagem[]>([])
    const [notas, setNotas] = useState<NotaPessoal[]>([])


    // Acrescenta uma personagem, sem repetir. Spread: cria um array NOVO (nunca push).
    function adicionarFavorito(personagem: Personagem) {
        setFavoritos((atuais) =>
            atuais.some((p) => p.id === personagem.id) ? atuais : [...atuais, personagem],
        )
    }


    // Remove pelo id. filter cria um array NOVO (o estado nunca se altera à mão).
    function removerFavorito(id: string) {
        setFavoritos((atuais) => atuais.filter((p) => p.id !== id))
    }


    // Um só botão serve para as duas coisas: se já está na lista, remove; senão, acrescenta.
    function alternarFavorito(personagem: Personagem) {
        if (favoritos.some((p) => p.id === personagem.id)) {
            removerFavorito(personagem.id)
        } else {
            adicionarFavorito(personagem)
        }
    }

    function adicionarNota(nota: NotaPessoal) {
        setNotas((atuais) => [nota, ...atuais])
    }


    function removerNota(id: number) {
        setNotas((atuais) => atuais.filter((nota) => nota.id !== id))
    }


    return (
        <Routes>
         <Route element={<Layout totalFavoritos={favoritos.length} />}>
           <Route
             path="/"
             element={<ListagemPage favoritos={favoritos} aoAlternarFavorito={alternarFavorito} />}
           />
           <Route path="/personagens/:id" element={<DetalhePage favoritos={favoritos} aoAlternarFavorito={alternarFavorito} />} />
           <Route
             path="/minha-lista"
             element={
               <MinhaListaPage
                 favoritos={favoritos}
                 notas={notas}
                 aoRemover={removerFavorito}
                 aoGuardarNota={adicionarNota}
                 aoRemoverNota={removerNota}
               />
             }
           />
           <Route path="/aleatoria" element={<AleatoriaPage />} />
           <Route path="*" element={<NaoEncontradaPage />} />
         </Route>
        </Routes>
    )
}
