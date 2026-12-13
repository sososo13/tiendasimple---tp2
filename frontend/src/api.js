import { useEffect, useState } from 'react'

// Dirección del backend. En la computadora se usa localhost; al publicar,
// se configura VITE_API_URL en Netlify o Vercel (Unidad 7).
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Pide el listado de productos al único endpoint del backend.
export async function obtenerProductos() {
  let respuesta
  try {
    respuesta = await fetch(`${API_URL}/api/productos`)
  } catch {
    // fetch solo lanza error si no pudo conectarse (servidor apagado, sin internet o CORS)
    throw new Error('No se pudo conectar con el servidor.')
  }
  // fetch no lanza error ante un 404 o un 500: hay que revisar respuesta.ok
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con el código ${respuesta.status}`)
  }
  return respuesta.json()
}

// Hook propio: maneja los tres estados de la carga (cargando, error y datos).
export function useProductos() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true
    obtenerProductos()
      .then((datos) => {
        if (activo) setProductos(datos)
      })
      .catch((err) => {
        if (activo) setError(err.message)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })
    // Si el componente se desmonta antes de que llegue la respuesta, no se actualiza el estado
    return () => {
      activo = false
    }
  }, [])

  return { productos, cargando, error }
}
