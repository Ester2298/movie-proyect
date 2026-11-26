import { useEffect, useState } from "react";
import { getPeliculas, getDirectores, crearPelicula, eliminarPelicula, actualizarPelicula } from "./services/api";
import PeliculaLista from "./components/PeliculaLista";
import PeliculaForm from "./components/PeliculaForm";
import FiltroGenero from "./components/FiltroGenero";

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [directores, setDirectores] = useState([]);
  const [generoFiltro, setGeneroFiltro] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarDatos = () => {
    Promise.all([getPeliculas(generoFiltro), getDirectores()])
      .then(([datosPeliculas, datosDirectores]) => {
        setPeliculas(datosPeliculas);
        setDirectores(datosDirectores);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  };

  useEffect(() => {
    cargarDatos();
  }, [generoFiltro]);

  const handlePeliculaCreada = async (nuevaPelicula, apiKey) => {
    const peliculaGuardada = await crearPelicula(nuevaPelicula, apiKey);
    setPeliculas((prevPeliculas) => [...prevPeliculas, peliculaGuardada]);
  };

  const handleEliminarPelicula = async (id, apiKey) => {
    try {
      await eliminarPelicula(id, apiKey);
      setPeliculas((prevPeliculas) => prevPeliculas.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleActualizarPelicula = async (id, datosActualizados, apiKey) => {
    try {
      const peliculaModificada = await actualizarPelicula(id, datosActualizados, apiKey);
      setPeliculas((prevPeliculas) =>
        prevPeliculas.map((p) => (p.id === id ? peliculaModificada : p))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🎬 MovieAPI - Frontend</h1>

      {cargando && <p>Cargando películas y directores desde MovieAPI...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!cargando && !error && (
        <>
          <PeliculaForm directores={directores} onPeliculaCreada={handlePeliculaCreada} />
          
          <h2>Lista de Películas ({peliculas.length})</h2>
          
          <FiltroGenero 
            generoSeleccionado={generoFiltro} 
            onCambiarGenero={setGeneroFiltro} 
          />

          <PeliculaLista 
            peliculas={peliculas} 
            onEliminar={handleEliminarPelicula} 
            onActualizar={handleActualizarPelicula} 
          />
        </>
      )}
    </main>
  );
}

export default App;