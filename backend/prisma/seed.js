require("dotenv").config();
const prisma = require("../src/lib/prisma");

async function main() {
  const directoresIniciales = [
    { nombre: "Christopher Nolan", nacionalidad: "Británica" },
    { nombre: "Chris Columbus", nacionalidad: "Estadounidense" },
  ];

  const directoresPorNombre = {};

  for (const dir of directoresIniciales) {
    let existente = await prisma.director.findFirst({
      where: { nombre: dir.nombre },
    });

    if (!existente) {
      existente = await prisma.director.create({
        data: dir,
      });
    }

    directoresPorNombre[dir.nombre] = existente;
  }

  const peliculasIniciales = [
    {
      titulo: "Interstellar",
      genero: "Ciencia ficción",
      anio: 2014,
      duracion: 169,
      directorId: directoresPorNombre["Christopher Nolan"].id,
    },
    {
      titulo: "Harry Potter y la piedra filosofal",
      genero: "Fantasía",
      anio: 2001,
      duracion: 152,
      directorId: directoresPorNombre["Chris Columbus"].id,
    },
  ];

  for (const peli of peliculasIniciales) {
    const yaExiste = await prisma.pelicula.findFirst({
      where: {
        titulo: peli.titulo,
        anio: peli.anio,
      },
    });

    if (!yaExiste) {
      await prisma.pelicula.create({
        data: peli,
      });
    }
  }

  console.log("Seed ejecutado correctamente.");
}

main()
  .catch((error) => {
    console.error("Error ejecutando el seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });