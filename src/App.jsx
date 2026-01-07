import "./App.css";
import movies from "./data/movies";
import MovieList from "./components/MovieList";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        <MovieList movies={movies} />
      </section>
    </div>
  );
}

export default App;


