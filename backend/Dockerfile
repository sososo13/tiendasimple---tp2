# Imagen base liviana con versión fija de Node.js (LTS)
FROM node:24-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Primero las dependencias, para aprovechar la caché de capas
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Después el código
COPY . .

# Puerto por defecto (Render define su propio PORT y la app lo lee)
ENV PORT=3000
EXPOSE 3000

# Comando para iniciar la API
CMD ["node", "index.js"]
