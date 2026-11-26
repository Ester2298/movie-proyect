function FiltroGenero({ generoSeleccionado, onCambiarGenero }) {
  return (
    <div style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <label htmlFor="filtro-genero"><strong>Filtrar por género:</strong></label>
      <input
        id="filtro-genero"
        type="text"
        placeholder="Ej: Ciencia ficción, Acción..."
        value={generoSeleccionado}
        onChange={(e) => onCambiarGenero(e.target.value)}
        style={{ padding: "0.5rem", width: "250px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      {generoSeleccionado && (
        <button
          onClick={() => onCambiarGenero("")}
          style={{ padding: "0.5rem 0.75rem", backgroundColor: "#6c757d", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Limpiar
        </button>
      )}
    </div>
  );
}

export default FiltroGenero;