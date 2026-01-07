import "./App.css";
import movies from "./data/movies";
import MovieCard from "./components/MovieCard";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        {/* Render Movie Lists Here */}
        {movies.map((movie) =>( 
          <MovieCard key={`${movie.title} by ${movie.director}`} movie={movie}/>
          ))}
      </section>
    </div>
  );
}

export default App;


