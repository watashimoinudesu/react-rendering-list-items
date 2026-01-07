import "./App.css";
import { MovieBlogs } from "./MovieBlogs";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        <MovieBlogs />
      </section>
    </div>
  );
}

export default App;
