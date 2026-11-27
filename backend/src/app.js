require("dotenv").config();

const express = require("express");
const cors = require("cors"); // 1. Importar cors

const peliculasRoutes = require("./routes/peliculas.routes");
const directoresRoutes = require("./routes/directores.routes");

const prisma = require("./lib/prisma");

const app = express();

// 2. Habilitar CORS para React (puertos 5173 y 4173)
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:4173", "https://movie-proyect-frontend.onrender.com"],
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

module.exports = app;