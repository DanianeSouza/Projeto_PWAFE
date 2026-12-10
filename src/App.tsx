import { useState } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import DetalhePage from './pages/DetalhePage'
import ListagemPage from './pages/ListagemPage'
import MinhaListaPage from './pages/MinhaListaPage'
import NaoEncontradaPage from './pages/NaoEncontradaPage'
import type { Personagem } from './types'


// As três rotas obrigatórias do enunciado: listagem, detalhe e lista pessoal.
// O estado da lista pessoal vive AQUI, no pai comum das páginas, e desce por
// props, porque o enunciado não permite Context API (T03: levantar o estado).
export default function App() {
    // Lista pessoal (card #13). Fica em memória: ao recarregar a página, perde-se.
    const [favoritos, setFavoritos] = useState<Personagem[]>([])


    // Remove pelo id. filter cria um array NOVO (o estado nunca se altera à mão).
    function removerFavorito(id: number) {
        setFavoritos((atuais) => atuais.filter((p) => p.id !== id))
    }


    return (
        <Routes>
         <Route element={<Layout />}>
           <Route path="/" element={<ListagemPage />} />
           <Route path="/personagens/:id" element={<DetalhePage />} />
           <Route
             path="/minha-lista"
             element={<MinhaListaPage favoritos={favoritos} aoRemover={removerFavorito} />}
           />
           <Route path="*" element={<NaoEncontradaPage />} />
         </Route>
        </Routes>
    )
}
