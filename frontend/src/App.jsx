import { Routes, Route } from 'react-router'
import Header from './components/Header.jsx'
import Catalogo from './pages/Catalogo.jsx'
import Detalle from './pages/Detalle.jsx'

function App() {
  return (
    <>
      <Header />
      <main className="contenedor">
        <Routes>
          {/* Vista 1: Catálogo */}
          <Route path="/" element={<Catalogo />} />
          {/* Vista 2: Detalle (el :id es un parámetro de la ruta) */}
          <Route path="/producto/:id" element={<Detalle />} />
          {/* Cualquier otra ruta vuelve a mostrar el catálogo */}
          <Route path="*" element={<Catalogo />} />
        </Routes>
      </main>
      <footer className="pie">TiendaSimple · TP1 Tecnologías Web · 2026</footer>
    </>
  )
}

export default App
