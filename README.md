# 🚀 Consultor SQL - Despliegue en Producción

Este directorio contiene la orquestación principal del proyecto utilizando **Docker Compose**. Desde aquí puedes levantar, monitorear y destruir tanto el Frontend (React + Nginx) como el Backend (Node.js) con un solo comando.

---

## ⚙️ 1. Preparación del Entorno (Obligatorio)

Antes de levantar los contenedores, asegúrate de crear un archivo oculto llamado `.env` exactamente en esta misma carpeta (junto al `docker-compose.yml`). Docker Compose leerá este archivo automáticamente para inyectar las credenciales a la API.

**Crea el archivo `.env`:**
```env
PORT=3000
DB_HOST=tu_endpoint_de_aws_rds_o_ip
DB_USER=tu_usuario
DB_PASS=tu_contraseña
DB_NAME=tu_base_de_datos
```

## ▶️ 2. Levantar la Aplicación

Tienes dos formas de ejecutar el proyecto dependiendo de lo que necesites hacer:

### Opción A: Primer Plano (Modo Observador)

Ideal para la primera vez que lo corres. Bloquea la terminal pero te permite ver en tiempo real todos los logs combinados del frontend y el backend (útil para atrapar errores rápidos).

```bash
docker-compose up
```

### Opción B: Segundo Plano (Modo Producción / Detached)

Es la forma correcta de dejarlo corriendo en tu servidor EC2. Levanta los contenedores en el fondo y te devuelve el control de la terminal para que puedas seguir trabajando o cerrar la sesión SSH sin que se apague el sistema.

```bash
docker-compose up -d
```

## 📊 3. Monitoreo y Logs

Si levantaste la aplicación en segundo plano (`-d`) y necesitas ver qué está pasando, puedes consultar los logs en cualquier momento:

**Ver los logs de todos los contenedores en tiempo real:**

```bash
docker-compose logs -f
```

**Ver los logs de un servicio específico (ej. solo el backend):**

```bash
docker-compose logs -f backend
```

## 🛑 4. Detener y Borrar Todo (Limpieza Total)

Cuando necesites actualizar, reiniciar desde cero, o simplemente apagar el proyecto, utiliza estos comandos:

**Solo apagar (Conserva los contenedores y redes para levantarlos rápido después):**

```bash
docker-compose stop
```

**Destrucción Estándar (Borra contenedores y redes creadas por el compose):**

```bash
docker-compose down
```

**💥 Destrucción Total (Modo Limpieza Profunda):**

Si quieres borrar los contenedores, las redes y **también** los volúmenes asociados (útil si la base de datos estuviera en Docker y quisieras resetearla) y las imágenes huérfanas:

```bash
docker-compose down -v --rmi all
```

## 🧑‍💻 Autor

Diseñado y desarrollado por **Tobías Rafael Zamora Santos**.

---

```text
Con esto, se tiene un proyecto listo para probar una base de datos desde la web, sin necesidad de que cada integrante este levantando el servidor de mysql localmente:
1. Frontend reactivo y validado.
2. Interfaz oscura elegante con Tailwind y componentes de MUI.
3. Backend modularizado con Node y MySQL.
4. Proxy inverso con Nginx para eliminar problemas de CORS.
5. Orquestación completa con Docker Compose.
```