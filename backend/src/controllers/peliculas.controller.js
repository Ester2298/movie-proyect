
const prisma = require("../lib/prisma");

// Obtener todas las películas, con filtro opcional por género
async function obtenerPeliculas(req, res) {
  try {
    const { genero } = req.query;

    const peliculas = await prisma.pelicula.findMany({
      where: genero
        ? {
            genero: {
              contains: genero,
            },
          }
        : {},
      include: {
        director: true,
      },
    });

    res.status(200).json(peliculas);
  } catch (error) {
    console.error("Error al obtener películas:", error);

    res.status(500).json({
      error: "No se han podido obtener las películas",
    });
  }
}

// Obtener una película por su ID
async function obtenerPeliculaPorId(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "El ID debe ser un número entero positivo",
      });
    }

    const pelicula = await prisma.pelicula.findUnique({
      where: { id },
      include: {
        director: true,
      },
    });

    if (!pelicula) {
      return res.status(404).json({
        error: "Película no encontrada",
      });
    }

    res.status(200).json(pelicula);
  } catch (error) {
    console.error("Error al obtener la película:", error);

    res.status(500).json({
      error: "No se ha podido obtener la película",
    });
  }
}

// Crear una película
async function crearPelicula(req, res) {
  try {
    const { titulo, genero, anio, directorId, duracion } = req.body;

    if (
      duracion !== undefined &&
      (!Number.isInteger(duracion) || duracion <= 0)
    ) {
      return res.status(400).json({
        error: "La duración debe ser un número entero positivo",
      });
    }

    if (
      typeof titulo !== "string" ||
      titulo.trim() === "" ||
      typeof genero !== "string" ||
      genero.trim() === "" ||
      !Number.isInteger(anio) ||
      !Number.isInteger(directorId) ||
      anio <= 0 ||
      directorId <= 0
    ) {
      return res.status(400).json({
        error:
          "El título, el género, un año válido y un ID de director válido son obligatorios",
      });
    }

    const director = await prisma.director.findUnique({
      where: { id: directorId },
    });

    if (!director) {
      return res.status(400).json({
        error: "El director indicado no existe",
      });
    }

    const pelicula = await prisma.pelicula.create({
      data: {
        titulo: titulo.trim(),
        genero: genero.trim(),
        anio,
        directorId,
        duracion: duracion ?? null,
      },
      include: {
        director: true,
      },
    });

    res.status(201).json(pelicula);
  } catch (error) {
    console.error("Error al crear la película:", error);

    res.status(500).json({
      error: "No se ha podido crear la película",
    });
  }
}

// Actualizar una película
async function actualizarPelicula(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "El ID debe ser un número entero positivo",
      });
    }

    const { titulo, genero, anio, directorId, duracion } = req.body;

    if (
      titulo === undefined &&
      genero === undefined &&
      anio === undefined &&
      directorId === undefined &&
      duracion === undefined
    ) {
      return res.status(400).json({
        error: "Debes indicar al menos un campo para actualizar",
      });
    }

    if (
      (titulo !== undefined &&
        (typeof titulo !== "string" || titulo.trim() === "")) ||
      (genero !== undefined &&
        (typeof genero !== "string" || genero.trim() === "")) ||
      (anio !== undefined && (!Number.isInteger(anio) || anio <= 0)) ||
      (directorId !== undefined &&
        (!Number.isInteger(directorId) || directorId <= 0)) ||
      (duracion !== undefined &&
        (!Number.isInteger(duracion) || duracion <= 0))
    ) {
      return res.status(400).json({
        error: "Los datos enviados no son válidos",
      });
    }

    const peliculaExistente = await prisma.pelicula.findUnique({
      where: { id },
    });

    if (!peliculaExistente) {
      return res.status(404).json({
        error: "Película no encontrada",
      });
    }

    if (directorId !== undefined) {
      const director = await prisma.director.findUnique({
        where: { id: directorId },
      });

      if (!director) {
        return res.status(400).json({
          error: "El director indicado no existe",
        });
      }
    }

    const datosActualizados = {};

    if (titulo !== undefined) {
      datosActualizados.titulo = titulo.trim();
    }

    if (genero !== undefined) {
      datosActualizados.genero = genero.trim();
    }

    if (anio !== undefined) {
      datosActualizados.anio = anio;
    }

    if (directorId !== undefined) {
      datosActualizados.directorId = directorId;
    }

    if (duracion !== undefined) {
      datosActualizados.duracion = duracion;
    }

    const pelicula = await prisma.pelicula.update({
      where: { id },
      data: datosActualizados,
      include: {
        director: true,
      },
    });

    res.status(200).json(pelicula);
  } catch (error) {
    console.error("Error al actualizar la película:", error);

    res.status(500).json({
      error: "No se ha podido actualizar la película",
    });
  }
}

// Eliminar una película
async function eliminarPelicula(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "El ID debe ser un número entero positivo",
      });
    }

    const pelicula = await prisma.pelicula.findUnique({
      where: { id },
    });

    if (!pelicula) {
      return res.status(404).json({
        error: "Película no encontrada",
      });
    }

    await prisma.pelicula.delete({
      where: { id },
    });

    res.status(200).json({
      mensaje: "Película eliminada correctamente",
      pelicula,
    });
  } catch (error) {
    console.error("Error al eliminar la película:", error);

    res.status(500).json({
      error: "No se ha podido eliminar la película",
    });
  }
}

module.exports = {
  obtenerPeliculas,
  obtenerPeliculaPorId,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula,
};
