const express = require("express");

const router = express.Router();

const comprobarApiKey = require("../middleware/apiKey.middleware");

const {
  obtenerPeliculas,
  obtenerPeliculaPorId,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula,
} = require("../controllers/peliculas.controller");

// Consultar todas las películas
router.get("/", obtenerPeliculas);

// Crear una película (protegido con API key)
router.post("/", comprobarApiKey, crearPelicula);

// Actualizar una película (protegido con API key)
router.patch("/:id", comprobarApiKey, actualizarPelicula);

// Eliminar una película (protegido con API key)
router.delete("/:id", comprobarApiKey, eliminarPelicula);

// Consultar una película por ID
router.get("/:id", obtenerPeliculaPorId);

module.exports = router;