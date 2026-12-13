import ProductoCard from '../components/ProductoCard.jsx'
import { Cargando, ErrorCarga } from '../components/Estado.jsx'
import { useProductos } from '../api.js'

// Vista Catálogo: obtiene los productos desde el backend y los lista reutilizando ProductoCard.
function Catalogo() {
  const { productos, cargando, error } = useProductos()

  if (cargando) return <Cargando />
  if (error) return <ErrorCarga mensaje={error} />

  return (
    <section>
      <h1 className="titulo-vista">Catálogo de productos</h1>
      <p className="subtitulo">{productos.length} productos disponibles</p>

      <div className="grilla">
        {productos.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  )
}

export default Catalogo
