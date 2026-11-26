const API_URL = import.meta.env.VITE_API_URL;

export async function getPeliculas(genero = "") {
  const url = genero
    ? `${API_URL}/api/peliculas?genero=${encodeURIComponent(genero)}`
    : `${API_URL}/api/peliculas`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar las películas del servidor.");
  }

  return await respuesta.json();
}

export async function getDirectores() {
  const respuesta = await fetch(`${API_URL}/api/directores`);

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los directores.");
  }

  return await respuesta.json();
}

export async function crearPelicula(nuevaPelicula, apiKey) {
  const respuesta = await fetch(`${API_URL}/api/peliculas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(nuevaPelicula),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al crear la película.");
  }

  return datos;
}

export async function eliminarPelicula(id, apiKey) {
  const respuesta = await fetch(`${API_URL}/api/peliculas/${id}`, {
    method: "DELETE",
    headers: {
      "x-api-key": apiKey,
    },
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al eliminar la película.");
  }

  return datos;
}

export async function actualizarPelicula(id, datosActualizados, apiKey) {
  const respuesta = await fetch(`${API_URL}/api/peliculas/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(datosActualizados),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Error al actualizar la película.");
  }

  return datos;
}