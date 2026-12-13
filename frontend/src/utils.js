// Formatea un número como precio en pesos argentinos: 45999 -> "$ 45.999"
export function formatearPrecio(valor) {
  return valor.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })
}
