const express = require('express');
const cors = require('cors');
const productos = require('./productos');

// Configuración por variables de entorno (Unidad 7):
// - PORT la define Render en producción; en la computadora se usa 3000.
// - ORIGEN_WEB es la dirección del frontend que puede consumir la API.
//   Se pueden indicar varias separadas por coma (por ejemplo la de Netlify y la local).
const PORT = process.env.PORT || 3000;
const ORIGEN_WEB = process.env.ORIGEN_WEB || 'http://localhost:5173';

const app = express();
app.use(cors({ origin: ORIGEN_WEB.split(',').map((o) => o.trim()) }));

// Middleware de registro: anota cada solicitud en la consola (se ve en los Logs de Render)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// Único endpoint de la API: devuelve el listado de productos en JSON
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// Cualquier otra ruta responde 404 con el mismo formato de error
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejador de errores: responde 500 sin mostrar detalles internos
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
