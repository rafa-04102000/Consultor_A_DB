# Backend - Consultor SQL API

Esta es la API RESTful encargada de procesar, validar y ejecutar las sentencias SQL provenientes del frontend. Está construida con Node.js y Express, utilizando la arquitectura de ES Modules.

## 🚀 Tecnologías y Dependencias

El proyecto utiliza las siguientes tecnologías principales:

* **[Node.js](https://nodejs.org/)** - Entorno de ejecución.
* **[Express](https://expressjs.com/)** - Framework web para la creación de la API.
* **[MySQL2](https://www.npmjs.com/package/mysql2)** - Driver para la conexión y ejecución de consultas en la base de datos (soporta Promesas).
* **[CORS](https://www.npmjs.com/package/cors)** - Middleware para habilitar el intercambio de recursos de origen cruzado.
* **[Dotenv](https://www.npmjs.com/package/dotenv)** - Manejo de variables de entorno.
* **Nodemon** (Dev) - Reinioco automático del servidor en desarrollo.

> **Nota Arquitectónica:** Este proyecto utiliza **ES Modules** (`"type": "module"` en el `package.json`), por lo que se emplea la sintaxis moderna de `import/export` en lugar de `require()`.

---

## ⚙️ Configuración del Entorno

1. Clona el repositorio y navega a la carpeta del backend.
2. Instala las dependencias usando NPM o PNPM:

```bash
# Usando npm
npm install

# Usando pnpm
pnpm install
```
3. Crea un archivo `.env` en la raíz del directorio backend basándote en el archivo de plantilla `.env.template`:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=tu_contraseña_aqui
DB_NAME=nombre_de_tu_bd
```

## 🛠️ Scripts de Ejecución

En el archivo `package.json` están configurados los siguientes scripts para levantar el servidor:

- **Desarrollo**: Ejecuta el servidor con `nodemon` para que se reinicie automáticamente al guardar cambios.

```bash
npm run dev
# o
pnpm dev
```

- **Producción**: Ejecuta el servidor de forma estándar. (Este es el comando que utiliza el contenedor de Docker).
```
npm start
# o
pnpm start
```

## 📡 Endpoints de la API

### Ejecutar Consultas SQL

Procesa un arreglo de sentencias SQL (lectura, procedimientos almacenados, describe) y devuelve los resultados formateados.

- **URL:** `/querys/execute`
- **Método:** `POST`
- **Headers:** `Content-Type: application/json`

### Cuerpo de la Petición (Request Body)

La API espera recibir un objeto con un arreglo de `consultas` (strings).

```json
{
  "consultas": [
    "CALL SP_ReporteMundialPorAnio(1930)",
    "SELECT * FROM mundiales"
  ]
}
```

### Respuesta Exitosa (200 OK)

Devuelve un objeto con un mensaje de éxito y un arreglo de resultados correspondientes a cada consulta enviada.

```json
{
  "mensaje": "Consultas ejecutadas con éxito",
  "resultados": [
    {
      "consulta": "SELECT * FROM mundiales",
      "datos": [
        {
          "id": 1,
          "campeon": "Argentina",
          "anio": 2022
        }
      ]
    }
  ]
}
```

### Respuesta de Error (400 / 500)

Si existe un error de sintaxis SQL o un problema de conexión.

```json
{
  "error": "Error al ejecutar las consultas",
  "detalle": "You have an error in your SQL syntax; check the manual..."
}
```

## 🐳 Docker (Opcional)

Este backend está preparado para ser contenerizado. Para construir y correr la imagen:

```bash
docker build -t consultor-backend:latest .
docker run -p 3000:3000 --env-file .env consultor-backend
```

## 🧑‍💻 Autor

Diseñado y desarrollado por **Tobías Rafael Zamora Santos**.