# MovieAPI (Backend + Frontend)

Gestión de películas y directores con API REST y aplicación web.

## Tecnologías

Node.js, Express, Prisma, SQLite, React, Vite, Git, GitHub, Render.

## Estructura

- `backend/`: API REST con Express y Prisma.
- `frontend/`: Interfaz web con React y Vite.

## Ejecución en local

1. Backend: copiar `backend/.env.example` a `backend/.env` (o `backend/src/.env.example`), instalar dependencias, aplicar migraciones y arrancar el servidor.
2. Frontend: copiar `frontend/.env.example` a `frontend/.env`, instalar dependencias y arrancar el servidor de desarrollo.

## Variables de entorno

Consultar `backend/.env.example` y `frontend/.env.example` (sin incluir valores secretos).

## Despliegue en Producción (Render)

El proyecto está desplegado en Render dividido en dos servicios conectados entre sí:

- **Frontend (Static Site):** https://movie-proyect-frontend.onrender.com
- **Backend API (Web Service):** https://movie-proyect.onrender.com

### Configuración de servicios y variables de entorno

#### 1. Backend (`backend/`)
- **Build Command:** `npm install && npx prisma generate && npx prisma migrate deploy`
- **Start Command:** `node src/server.js`
- **Variables de entorno:**
  - `DATABASE_URL`: `file:./dev.db`
  - `API_KEY`: clave requerida en la cabecera `x-api-key` para operaciones protegidas (`POST`, `PUT`, `DELETE`).

#### 2. Frontend (`frontend/`)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Variables de entorno:**
  - `VITE_API_URL`: `https://movie-proyect.onrender.com`

> **Nota sobre el entorno gratuito de Render:** Las instancias gratuitas entran en reposo tras unos minutos de inactividad, por lo que la primera petición puede tardar alrededor de 50 segundos en responder mientras arranca el servidor. Asimismo, el sistema de archivos de SQLite es efímero en este plan y se reinicia tras cada nuevo despliegue o suspensión de la instancia.