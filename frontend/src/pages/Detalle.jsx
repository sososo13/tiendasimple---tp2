import { useParams, Link } from 'react-router'
import { Cargando, ErrorCarga } from '../components/Estado.jsx'
import { useProductos } from '../api.js'
import { formatearPrecio } from '../utils.js'

// Vista Detalle: lee el id de la URL, busca el producto en el listado que devuelve
// el mismo endpoint del backend y muestra su información completa.
function Detalle() {
  const { id } = useParams()
  const { productos, cargando, error } = useProductos()

  if (cargando) return <Cargando />
  if (error) return <ErrorCarga mensaje={error} />

  const producto = productos.find((p) => p.id === Number(id))

  if (!producto) {
    return (
      <section className="detalle detalle--vacio">
        <h1 className="titulo-vista">Producto no encontrado</h1>
        <p>No existe un producto con el código {id}.</p>
        <Link to="/" className="boton">
          Volver al catálogo
        </Link>
      </section>
    )
  }

  const { nombre, precio, descripcionLarga, categoria, stock, icono } = producto

  return (
    <section>
      <Link to="/" className="volver">
        ← Volver al catálogo
      </Link>

      <div className="detalle">
        <div className="detalle__imagen" aria-hidden="true">
          {icono}
        </div>

        <div className="detalle__info">
          <span className="etiqueta">{categoria}</span>
          <h1 className="detalle__titulo">{nombre}</h1>
          <p className="detalle__precio">{formatearPrecio(precio)}</p>
          <p className="detalle__descripcion">{descripcionLarga}</p>

          <dl className="detalle__datos">
            <dt>Código</dt>
            <dd>#{String(producto.id).padStart(4, '0')}</dd>
            <dt>Disponibilidad</dt>
            <dd>{stock > 0 ? `${stock} unidades en stock` : 'Sin stock'}</dd>
          </dl>

          <button className="boton boton--grande" disabled={stock === 0}>
            {stock > 0 ? 'Agregar al carrito' : 'Sin stock'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Detalle
