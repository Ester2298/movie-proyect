require("dotenv").config();

const express = require("express");
const cors = require("cors"); // 1. Importar cors

const peliculasRoutes = require("./routes/peliculas.routes");
const directoresRoutes = require("./routes/directores.routes");

const prisma = require("./lib/prisma");

const app = express();

// 2. Habilitar CORS para React (puertos 5173 y 4173 y producción en Render)
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:4173",
      "https://movie-proyect-frontend.onrender.com",
    ],
  })
);

app.use(express.json());

app.use("/api/peliculas", peliculasRoutes);
app.use("/api/directores", directoresRoutes);

app.get("/", (req, res) => {
  res.json({
    mensaje: "Bienvenido a MovieAPI",
    estado: "Servidor funcionando",
  });
});

app.get("/api/health", async (req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      estado: "ok",
      entorno: process.env.NODE_ENV || "development",
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/estado-db", async (req, res) => {
  try {
    const totalDirectores = await prisma.director.count();

    res.json({
      mensaje: "Conexión con la base de datos correcta",
      totalDirectores,
    });
  } catch (error) {
    console.error("Error al conectar con la base de datos:", error);

    res.status(500).json({
      error: "No se ha podido consultar la base de datos",
    });
  }
});

// Gestionar rutas que no existen
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
  });
});

// Manejador centralizado de errores (sin exponer trazas en producción)
app.use((err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;
  const esProduccion = process.env.NODE_ENV === "production";

  console.error("Error en la aplicación:", err.message);

  res.status(statusCode).json({
    error:
      esProduccion && statusCode === 500
        ? "Error interno del servidor"
        : err.message || "Error interno del servidor",
    ...(esProduccion ? {} : { detalle: err.stack }),
  });
});

module.exports = app;