FROM node:20-alpine

WORKDIR /app

# Copiamos dependencias primero para aprovechar la caché de Docker
COPY package*.json ./
RUN npm install

# Copiamos el código fuente y compilamos NestJS (dist/)
COPY . .
RUN npm run build

# Ejecutamos la versión compilada de producción
CMD ["npm", "run", "start:prod"]