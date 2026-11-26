# MovieAPI (Backend + Frontend)

Gestión de películas y directores con API REST y aplicación web[cite: 10, 20].

## Tecnologías

Node.js, Express, Prisma, SQLite, React, Vite, Git, GitHub, Render[cite: 10, 12, 20].

## Estructura

- `backend/`: API REST con Express y Prisma[cite: 10, 20].
- `frontend/`: Interfaz web con React y Vite[cite: 10, 12].

## Ejecución en local

1. Backend: copiar `backend/.env.example` a `backend/.env` (o `backend/src/.env.example`), instalar dependencias, aplicar migraciones y arrancar el servidor[cite: 10, 20].
2. Frontend: copiar `frontend/.env.example` a `frontend/.env`, instalar dependencias y arrancar el servidor de desarrollo[cite: 10, 19].

## Variables de entorno

Consultar `backend/.env.example` y `frontend/.env.example` (sin incluir valores secretos)[cite: 10, 19, 20].

## Despliegue

- Frontend: pendiente de desplegar en Render[cite: 10, 12].
- API: pendiente de desplegar en Render[cite: 10, 12].

> Nota: en el plan gratuito de Render, el sistema de archivos es efímero y la base de datos SQLite no persiste tras reinicios o despliegues[cite: 10, 17].