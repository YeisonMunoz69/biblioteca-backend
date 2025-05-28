FROM node:18-alpine AS builder

WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar el código fuente
COPY . .

# Añade esta línea a tu Dockerfile en la sección de construcción
COPY .env.kubernetes ./.env

# Compilar el proyecto
RUN npm run build

# Etapa de producción
FROM node:18-alpine

WORKDIR /app

# Establecer variables de entorno para producción
ENV NODE_ENV=production

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar solo dependencias de producción
RUN npm ci --only=production

# Copiar archivos compilados desde la etapa anterior
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/.env ./.env

# Crear directorio de logs con permisos adecuados
RUN mkdir -p /app/logs && chown -R node:node /app

# El usuario node ya existe en la imagen de Node.js
USER node

# Exponer el puerto de la aplicación
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["node", "dist/main"]