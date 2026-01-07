import GenreTag from "./GenreTag";

function MovieDetails({ movie }) {
  return (
    <div className="detail-in-card-movie">
      <p>
        <strong>Title:</strong> {movie.title}
      </p>
      <p>
        <strong>Year:</strong> {movie.year}
      </p>
      <p>
        <strong>Runtime:</strong> {movie.runtime}
      </p>
      <p className="detail-row-genres">
        <strong>Genres:</strong>
        <span className="genres-container">
          {movie.genres.map((genre, index) => (
            <GenreTag key={`${genre}-${index}`} genre={genre} />
          ))}
        </span>
      </p>
      <p>
        <strong>IMDB Ratings:</strong> {movie.imdbRating}
      </p>
      <p>
        <strong>IMDB Votes:</strong> {movie.imdbVotes}
      </p>
    </div>
  );
}

export default MovieDetails;

