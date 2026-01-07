import movies from "./data/movies";
import { MovieCards } from "./component/moviecards";

export function MovieBlogs() {
  return (
    
      <div>
        {movies.map((movie) => (
          <MovieCards key={movie.id || movie.title} movie={movie} />
        ))}
      </div>
    
  );
}
