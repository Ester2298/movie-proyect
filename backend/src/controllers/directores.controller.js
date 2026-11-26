
const prisma = require("../lib/prisma");

async function obtenerDirectores(req, res) {
  try {
    const directores = await prisma.director.findMany();

    res.status(200).json(directores);
  } catch (error) {
    console.error("Error al obtener directores:", error);

    res.status(500).json({
      error: "No se han podido obtener los directores",
    });
  }
}


async function obtenerDirectorPorId(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "El ID debe ser un número entero positivo",
      });
    }

    const director = await prisma.director.findUnique({
      where: { id },
    });

    if (!director) {
      return res.status(404).json({
        error: "Director no encontrado",
      });
    }

    res.status(200).json(director);
  } catch (error) {
    console.error("Error al obtener el director:", error);

    res.status(500).json({
      error: "No se ha podido obtener el director",
    });
  }
}


async function obtenerPeliculasDeDirector(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "El ID debe ser un número entero positivo",
      });
    }

    const director = await prisma.director.findUnique({
      where: { id },
      include: {
        peliculas: true,
      },
    });

    if (!director) {
      return res.status(404).json({
        error: "Director no encontrado",
      });
    }

    res.status(200).json(director);
  } catch (error) {
    console.error("Error al obtener las películas del director:", error);

    res.status(500).json({
      error: "No se han podido obtener las películas del director",
    });
  }
}


async function crearDirector(req, res) {
  try {
    const { nombre, nacionalidad } = req.body;

    if (
      typeof nombre !== "string" ||
      nombre.trim() === "" ||
      typeof nacionalidad !== "string" ||
      nacionalidad.trim() === ""
    ) {
      return res.status(400).json({
        error: "El nombre y la nacionalidad son obligatorios",
      });
    }

    const director = await prisma.director.create({
      data: {
        nombre: nombre.trim(),
        nacionalidad: nacionalidad.trim(),
      },
    });

    res.status(201).json(director);
  } catch (error) {
    console.error("Error al crear el director:", error);

    res.status(500).json({
      error: "No se ha podido crear el director",
    });
  }
}



module.exports = {
  obtenerDirectores,
  obtenerDirectorPorId,
  obtenerPeliculasDeDirector,
  crearDirector,
};