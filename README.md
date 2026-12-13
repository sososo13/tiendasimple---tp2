# TiendaSimple — TP2 Integrador · Tecnologías Web

Catálogo de una tienda online ficticia. El frontend (React + Vite + React Router) obtiene los productos desde un backend propio (Node.js + Express), que se ejecuta como contenedor Docker. Ambos se publican en la nube y se vuelven a desplegar solos con cada push a `main`.

## Enlaces

| | | URL |
|---|---|
| Frontend publicado | https://tiendasimple-sss.netlify.app |
| Endpoint del backend | https://tiendasimple-api-237w.onrender.com/api/productos |
| Repositorio de GitHub | https://github.com/sososo13/tiendasimple---tp2 |
| Tablero Kanban | https://github.com/users/sososo13/projects/1 |

> El backend está en el plan gratuito de Render: si no recibió visitas en los últimos 15 minutos, la primera carga puede tardar alrededor de un minuto.

## Estructura

```
.
├── backend/                  # API en Node.js + Express
│   ├── index.js              # Servidor y endpoint GET /api/productos
│   ├── productos.js          # Datos del catálogo (antes estaban en el frontend)
│   ├── Dockerfile            # Imagen del backend
│   └── .dockerignore
├── frontend/                 # SPA en React (proyecto del TP1)
│   ├── src/api.js            # fetch al backend y hook useProductos
│   ├── src/pages/            # Vistas Catálogo y Detalle
│   ├── src/components/       # ProductoCard, Header, mensajes de carga/error
│   └── public/_redirects     # Para que las rutas de la SPA funcionen en Netlify
├── .github/workflows/ci.yml  # Pipeline: construye la imagen Docker en cada push a main
└── README.md
```

## Ejecutar en la computadora

Backend (queda en http://localhost:3000/api/productos):

```bash
cd backend
npm install
npm run dev
```

Frontend (queda en http://localhost:5173), en otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Backend con Docker:

```bash
cd backend
docker build -t tiendasimple-api .
docker run -d -p 3000:3000 --name tiendasimple-api tiendasimple-api
```

## Variables de entorno

| Variable | Dónde | Para qué |
|---|---|---|
| `PORT` | Backend (la define Render) | Puerto en el que escucha la API. Por defecto 3000. |
| `ORIGEN_WEB` | Backend (Render) | Dirección del frontend permitida por CORS, sin barra final. Admite varias separadas por coma. |
| `VITE_API_URL` | Frontend (Netlify) | Dirección del backend, sin barra final. |

## Cómo se cumple cada punto

1. **Backend y conexión:** `GET /api/productos` devuelve los 6 productos en JSON. La vista Catálogo los obtiene con `fetch` (`frontend/src/api.js`). La vista Detalle usa el mismo endpoint y busca el producto por su `id`.
2. **Contenedor:** `backend/Dockerfile` (imagen `node:24-alpine`, `npm ci --omit=dev`).
3. **Repositorio e integración continua:** el backend se desarrolló en la rama `feature/backend` y se unió a `main` con un merge. El workflow `.github/workflows/ci.yml` construye la imagen Docker en cada push a `main`.
4. **Despliegue:** frontend en Netlify y backend en Render (desde su Dockerfile), ambos conectados al repositorio con despliegue automático.
5. **Planificación ágil:** tablero Kanban público (ver enlace arriba).
