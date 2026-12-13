import { Link } from 'react-router'

function Header() {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__interior">
        {/* Link navega sin recargar la página (a diferencia de <a href>) */}
        <Link to="/" className="logo">
          🛒 TiendaSimple
        </Link>
        <nav>
          <Link to="/" className="nav__link">
            Catálogo
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
