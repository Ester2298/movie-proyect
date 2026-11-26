const express = require("express");

const router = express.Router();

const comprobarApiKey = require("../middleware/apiKey.middleware");

const {
  obtenerDirectores,
  obtenerDirectorPorId,
  obtenerPeliculasDeDirector,
  crearDirector,
} = require("../controllers/directores.controller");

router.get("/", obtenerDirectores);
router.post("/", comprobarApiKey, crearDirector);
router.get("/:id/peliculas", obtenerPeliculasDeDirector);
router.get("/:id", obtenerDirectorPorId);

module.exports = router;