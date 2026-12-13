import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import ListagemPage from './pages/ListagemPage'
import DetalhePage from './pages/DetalhePage'
import MinhaListaPage from './pages/MinhaListaPage'
import AleatoriaPage from './pages/AleatoriaPage'
import NaoEncontradaPage from './pages/NaoEncontradaPage'

// As três rotas obrigatórias do enunciado: listagem, detalhe e lista pessoal.
// O estado da lista pessoal vai viver AQUI (o pai comum das páginas) e desce
// por props, porque o enunciado não permite Context API (card #13).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ListagemPage />} />
        <Route path="/personagens/:id" element={<DetalhePage />} />
        <Route path="/minha-lista" element={<MinhaListaPage />} />
        <Route path="/aleatoria" element={<AleatoriaPage />} />
        <Route path="*" element={<NaoEncontradaPage />} />
      </Route>
    </Routes>
  )
}
