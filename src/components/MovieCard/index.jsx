import MovieImage from "./MovieImage";
import MovieDetails from "./MovieDetails";

function MovieCard({ movie }) {
  return (
    <article className="card-movie">
      <MovieImage src={movie.image} alt={movie.title} />
      <MovieDetails movie={movie} />
    </article>
  );
}

export default MovieCard;

