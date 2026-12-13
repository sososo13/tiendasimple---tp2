// Catálogo de productos de TiendaSimple.
// En el TP1 estos datos estaban en el frontend; ahora los sirve el backend.
const productos = [
  {
    id: 1,
    nombre: 'Auriculares Inalámbricos',
    precio: 45999,
    descripcion: 'Auriculares bluetooth con cancelación de ruido.',
    descripcionLarga:
      'Auriculares over-ear con conexión Bluetooth 5.3, cancelación activa de ruido y hasta 30 horas de batería. Incluyen estuche rígido y cable USB-C.',
    categoria: 'Audio',
    stock: 12,
    icono: '🎧',
  },
  {
    id: 2,
    nombre: 'Teclado Mecánico',
    precio: 62500,
    descripcion: 'Teclado mecánico retroiluminado con switches red.',
    descripcionLarga:
      'Teclado mecánico de formato TKL con switches red lineales, retroiluminación RGB configurable y teclas de doble inyección. Distribución en español latinoamericano.',
    categoria: 'Periféricos',
    stock: 8,
    icono: '⌨️',
  },
  {
    id: 3,
    nombre: 'Mouse Ergonómico',
    precio: 21900,
    descripcion: 'Mouse vertical que reduce la tensión en la muñeca.',
    descripcionLarga:
      'Mouse inalámbrico de diseño vertical, sensor óptico de 2400 DPI ajustable, 6 botones y batería recargable. Ideal para largas jornadas frente a la computadora.',
    categoria: 'Periféricos',
    stock: 20,
    icono: '🖱️',
  },
  {
    id: 4,
    nombre: 'Monitor 24"',
    precio: 189000,
    descripcion: 'Monitor Full HD IPS de 24 pulgadas.',
    descripcionLarga:
      'Monitor de 24 pulgadas con panel IPS, resolución 1920x1080, frecuencia de 75 Hz y bordes ultrafinos. Entradas HDMI y DisplayPort.',
    categoria: 'Monitores',
    stock: 5,
    icono: '🖥️',
  },
  {
    id: 5,
    nombre: 'Webcam HD',
    precio: 33750,
    descripcion: 'Cámara web 1080p con micrófono incorporado.',
    descripcionLarga:
      'Webcam con resolución 1080p a 30 fps, enfoque automático, micrófono estéreo con reducción de ruido y clip universal para monitor o notebook.',
    categoria: 'Video',
    stock: 15,
    icono: '📷',
  },
  {
    id: 6,
    nombre: 'Parlante Portátil',
    precio: 28400,
    descripcion: 'Parlante bluetooth resistente al agua.',
    descripcionLarga:
      'Parlante portátil con certificación IPX7, sonido 360°, 12 horas de autonomía y posibilidad de emparejar dos unidades en modo estéreo.',
    categoria: 'Audio',
    stock: 0,
    icono: '🔊',
  },
]

module.exports = productos
