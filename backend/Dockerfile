# Usamos la versión ligera de Node.js (Alpine de Linux)
FROM node:18-alpine

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos SOLO los archivos de dependencias primero
# Esto aprovecha el caché de Docker y hace que los futuros builds sean rapidísimos
COPY package*.json ./

# Instalamos las dependencias
# Nota: Si tuvieras dependencias de desarrollo (como nodemon), 
# usaríamos 'npm install --omit=dev' para producción, pero 'npm install' está bien para empezar.
RUN npm install

# Ahora copiamos el resto del código de tu backend
COPY . .

# Documentamos que este contenedor va a escuchar en el puerto 3000
EXPOSE 3000

# El comando definitivo para arrancar tu API
# ¡Ojo! No usamos nodemon aquí, en producción usamos node directamente
CMD ["node", "index.js"]