# Frontend - Consultor SQL

Esta es la interfaz de usuario del Consultor SQL, una aplicación web interactiva diseñada para escribir, validar y visualizar resultados de consultas a bases de datos en tiempo real. Está construida con **React** y empaquetada con **Vite** para ofrecer una experiencia de desarrollo ultrarrápida.

## 🚀 Tecnologías y Dependencias

El proyecto fue inicializado con `npx create-vite@latest` y utiliza las siguientes librerías:

### Core & Enrutamiento
* **React** + **Vite**
* **[React Router DOM](https://reactrouter.com/)** - Manejo de rutas y layouts (Header, Footer, vistas).

### Editor & Peticiones
* **[@uiw/react-codemirror](https://uiwjs.github.io/react-codemirror/)** - Editor de código profesional integrado.
* **[@codemirror/lang-sql](https://www.npmjs.com/package/@codemirror/lang-sql)** - Extensión para inteligencia, autocompletado y resaltado de sintaxis SQL.
* **[Axios](https://axios-http.com/)** - Cliente HTTP para comunicarse con el backend.
* **Dotenv** - Manejo de variables de entorno.

### Interfaz Visual (UI)
* **[Tailwind CSS v4](https://tailwindcss.com/)** - Framework de utilidades CSS para diseño responsivo y estilo "Dark Mode".
* **[MUI (Material UI)](https://mui.com/material-ui/)** - Utilizado específicamente para el Modal (Dialog) a pantalla completa y animaciones.
* **[Sileo](https://sileo.aaryan.design/)** - Sistema de notificaciones (Toasts) modernas y minimalistas.
* **[React Icons](https://react-icons.github.io/react-icons/)** - Iconografía vectorial de la interfaz.

---

## 🧠 Lógica Principal de la Aplicación

La interfaz no es solo un formulario estático; incluye lógica dinámica avanzada:

1. **Editor Inteligente:** El componente `Consultor.jsx` aloja a CodeMirror. Captura el texto ingresado, filtra las sentencias prohibidas (como `INSERT` o `DELETE`) y, si todo es correcto, divide las múltiples sentencias por punto y coma (`;`) para enviarlas en un arreglo al backend.
2. **Tablas Dinámicas:** A través del componente `TablaDinamica.jsx`, la aplicación lee las claves (keys) de los objetos JSON que responde la API y genera automáticamente las columnas (`<th>`) y filas (`<td>`). Es capaz de renderizar múltiples tablas simultáneamente si la consulta llama a un Procedimiento Almacenado (Stored Procedure).

---

## 🔀 Arquitectura de Proxy: Conectando Front y Back

Para evitar quemar URLs estáticas o IPs directamente en el código de React, la aplicación hace todas sus peticiones a la ruta relativa `/api/querys/execute`. Un proxy inverso se encarga de interceptar esta ruta, recortar el `/api` y enviarlo al backend real.

### 1. Entorno de Desarrollo (Vite)

En desarrollo (`npm run dev`), Vite actúa como servidor y proxy. La configuración se encuentra en `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Apunta a tu backend local
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // Quita la palabra "/api"
      }
    }
  }
})
```
Si React pide `/api/querys/execute`, Vite lo transforma y llama a `http://localhost:3000/querys/execute`.

## 2. Entorno de Producción (Nginx)

Cuando la aplicación se compila y se mete en Docker, Vite ya no existe. Nginx toma el control sirviendo los archivos estáticos y actuando como policía de tráfico a través del archivo `nginx.conf`.

```nginx
server {
    listen 80;

    # 1. Sirve la app de React
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # 2. Intercepta llamadas a la API y las redirige al contenedor del backend
    location /api/ {
        # IMPORTANTE: La barra (/) al final recorta el "/api/" de la ruta original
        proxy_pass http://backend:3000/;
    }
}
```

Gracias a la barra `/` al final del `proxy_pass`, Nginx intercepta `/api/querys/execute` y le manda al servicio "backend" (dentro de la red de Docker) la ruta `/querys/execute`.

---

## 🐳 Docker: Empaquetando para Producción

La aplicación se conteneriza utilizando un **Dockerfile Multietapa**, lo que garantiza que la imagen final sea extremadamente ligera y solo contenga lo estrictamente necesario.

### El Dockerfile Final

```dockerfile
# --- ETAPA 1: Construcción (Build) ---
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# --- ETAPA 2: Servidor Nginx (Producción) ---
FROM nginx:alpine
# Copia los archivos estáticos compilados
COPY --from=build /app/dist /usr/share/nginx/html
# Copia la configuración del proxy inverso
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

## Comandos para Crear la Imagen

Para construir la imagen de Docker, asegúrate de estar en la carpeta raíz del frontend (donde está el `Dockerfile`) y ejecuta:

```bash
# Construye la imagen y le asigna el nombre "consultor-frontend"
docker build -t consultor-frontend:latest .

# Si deseas subirla a Docker Hub, utiliza tu nombre de usuario:
docker build -t tu_usuario/consultor-frontend:latest .
docker push tu_usuario/consultor-frontend:latest
```

## 🧑‍💻 Autor

Diseñado y desarrollado por **Tobías Rafael Zamora Santos**.