import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import News from './pages/News'
import Rules from './pages/Rules'
import Guides from './pages/Guides'
import Board from './pages/Board'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/board" element={<Board />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
