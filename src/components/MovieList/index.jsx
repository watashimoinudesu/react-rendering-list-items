import MovieCard from "../MovieCard";

function MovieList({ movies }) {
  if (!movies || movies.length === 0) {
    return (
      <div className="movie-list-empty">
        <p>No movies available</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={`${movie.title}-${movie.director}`}
          movie={movie}
        />
      ))}
    </div>
  );
}

export default MovieList;

