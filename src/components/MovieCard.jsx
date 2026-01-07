function MovieCard({ movie }) {
  return (
    <div className="card-movie">
      <div>
        <img
          src={movie.image}
          alt={movie.title}
          className="image-in-card-movie"
          onError={(event) => {
            event.target.onerror = null;
            event.target.src="https://upload.wikimedia.org/wikipedia/commons/f/fc/No_picture_available.png";
          }}
        />
      </div>
      <div className="detail-in-card-movie">
        <p>Title:{movie.title}</p>
        <p>Year: {movie.year}</p>
        <p>Runtime: {movie.runtime}</p>
        <p>
          Genres:
          {movie.genres.map((genre) => (
            <span>{genre}</span>
          ))}
        </p>
        <p>IMDB Ratings : {movie.imdbRating}</p>
        <p>IMDB Votes : {movie.imdbVotes}</p>
      </div>
    </div>
  );
}

export default MovieCard;
