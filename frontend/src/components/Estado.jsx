// Mensajes de carga y de error, reutilizados por las dos vistas.
export function Cargando() {
  return (
    <div className="estado">
      <div className="spinner" aria-hidden="true"></div>
      <p>Cargando productos…</p>
      <p className="estado__nota">
        Si es la primera visita del día puede tardar hasta un minuto: el servidor gratuito se está iniciando.
      </p>
    </div>
  )
}

export function ErrorCarga({ mensaje }) {
  return (
    <div className="estado estado--error">
      <p>No se pudieron cargar los productos.</p>
      <p className="estado__nota">{mensaje}</p>
      <button className="boton" onClick={() => window.location.reload()}>
        Reintentar
      </button>
    </div>
  )
}
