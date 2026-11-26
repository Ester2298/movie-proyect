import { useState } from "react";

function PeliculaForm({ directores, onPeliculaCreada }) {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [anio, setAnio] = useState("");
  const [duracion, setDuracion] = useState("");
  const [directorId, setDirectorId] = useState("");
  const [apiKey, setApiKey] = useState(sessionStorage.getItem("apiKey") || "");
  const [errorForm, setErrorForm] = useState(null);
  const [exito, setExito] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorForm(null);
    setExito(null);

    if (!titulo || !genero || !anio || !directorId || !apiKey) {
      setErrorForm("Todos los campos obligatorios y la API Key deben estar rellenos.");
      return;
    }

    sessionStorage.setItem("apiKey", apiKey);

    const nuevaPelicula = {
      titulo,
      genero,
      anio: Number(anio),
      directorId: Number(directorId),
      ...(duracion ? { duracion: Number(duracion) } : {}),
    };

    try {
      await onPeliculaCreada(nuevaPelicula, apiKey);
      setExito("¡Película creada correctamente!");
      setTitulo("");
      setGenero("");
      setAnio("");
      setDuracion("");
      setDirectorId("");
    } catch (err) {
      setErrorForm(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "2px solid #007bff", padding: "1.5rem", borderRadius: "8px", marginBottom: "2rem" }}>
      <h3>Añadir Nueva Película</h3>

      {errorForm && <p style={{ color: "red" }}>{errorForm}</p>}
      {exito && <p style={{ color: "green" }}>{exito}</p>}

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>API Key (Protección):</label>
        <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} style={{ width: "100%", padding: "0.5rem" }} required />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Título:</label>
        <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} style={{ width: "100%", padding: "0.5rem" }} required />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Género:</label>
        <input type="text" value={genero} onChange={(e) => setGenero(e.target.value)} style={{ width: "100%", padding: "0.5rem" }} required />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Año de estreno:</label>
        <input type="number" value={anio} onChange={(e) => setAnio(e.target.value)} style={{ width: "100%", padding: "0.5rem" }} required />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Duración (minutos, opcional):</label>
        <input type="number" value={duracion} onChange={(e) => setDuracion(e.target.value)} style={{ width: "100%", padding: "0.5rem" }} />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Director:</label>
        <select value={directorId} onChange={(e) => setDirectorId(e.target.value)} style={{ width: "100%", padding: "0.5rem" }} required>
          <option value="">-- Selecciona un director --</option>
          {directores.map((dir) => (
            <option key={dir.id} value={dir.id}>{dir.nombre}</option>
          ))}
        </select>
      </div>

      <button type="submit" style={{ padding: "0.75rem 1.5rem", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
        Guardar Película
      </button>
    </form>
  );
}

export default PeliculaForm;