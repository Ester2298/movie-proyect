import PeliculaCard from "./PeliculaCard";

function PeliculaLista({ peliculas, onEliminar, onActualizar }) {
  if (peliculas.length === 0) {
    return <p>No hay películas registradas en la base de datos.</p>;
  }

  return (
    <div>
      {peliculas.map((pelicula) => (
        <PeliculaCard 
          key={pelicula.id} 
          pelicula={pelicula} 
          onEliminar={onEliminar} 
          onActualizar={onActualizar} 
        />
      ))}
    </div>
  );
}

export default PeliculaLista;