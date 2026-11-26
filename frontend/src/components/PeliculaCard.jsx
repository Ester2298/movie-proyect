import { useState } from "react";

function PeliculaCard({ pelicula, onEliminar, onActualizar }) {
  const [editando, setEditando] = useState(false);
  const [duracion, setDuracion] = useState(pelicula.duracion || "");

  const handleEliminar = () => {
    const apiKey = sessionStorage.getItem("apiKey");
    if (!apiKey) {
      alert("Introduce la API Key en el formulario para poder eliminar.");
      return;
    }
    if (confirm(`¿Estás seguro de eliminar "${pelicula.titulo}"?`)) {
      onEliminar(pelicula.id, apiKey);
    }
  };

  const handleGuardarCambios = () => {
    const apiKey = sessionStorage.getItem("apiKey");
    if (!apiKey) {
      alert("Introduce la API Key en el formulario para poder guardar cambios.");
      return;
    }
    onActualizar(pelicula.id, { duracion: Number(duracion) }, apiKey);
    setEditando(false);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px", marginBottom: "1rem" }}>
      <h3>{pelicula.titulo} ({pelicula.anio})</h3>
      <p><strong>Género:</strong> {pelicula.genero}</p>
      
      {editando ? (
        <div style={{ marginBottom: "0.5rem" }}>
          <label><strong>Editar Duración (min): </strong></label>
          <input 
            type="number" 
            value={duracion} 
            onChange={(e) => setDuracion(e.target.value)} 
            style={{ width: "80px", padding: "0.25rem", marginRight: "0.5rem" }} 
          />
          <button onClick={handleGuardarCambios} style={{ backgroundColor: "#28a745", color: "white", border: "none", padding: "0.25rem 0.5rem", borderRadius: "4px", cursor: "pointer" }}>
            Guardar
          </button>
        </div>
      ) : (
        pelicula.duracion && <p><strong>Duración:</strong> {pelicula.duracion} min</p>
      )}

      {pelicula.director && <p><strong>Director:</strong> {pelicula.director.nombre}</p>}

      <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
        <button 
          onClick={() => setEditando(!editando)} 
          style={{ backgroundColor: "#ffc107", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}
        >
          {editando ? "Cancelar" : "Editar"}
        </button>
        <button 
          onClick={handleEliminar} 
          style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default PeliculaCard;