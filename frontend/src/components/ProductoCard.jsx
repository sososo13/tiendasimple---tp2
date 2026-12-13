import { Link } from 'react-router'
import { formatearPrecio } from '../utils.js'

// Componente reutilizable: recibe un producto por props y lo muestra.
// Se usa una vez por cada ítem en la vista Catálogo.
function ProductoCard({ producto }) {
  const { id, nombre, precio, descripcion, icono, stock } = producto

  return (
    <article className="card">
      <div className="card__imagen" aria-hidden="true">
        {icono}
      </div>
      <div className="card__cuerpo">
        <h2 className="card__titulo">{nombre}</h2>
        <p className="card__descripcion">{descripcion}</p>
        <p className="card__precio">{formatearPrecio(precio)}</p>
        {stock === 0 && <span className="etiqueta etiqueta--agotado">Sin stock</span>}
        <Link to={`/producto/${id}`} className="boton">
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default ProductoCard
