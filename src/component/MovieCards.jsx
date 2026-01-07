import { GenreBadge } from "./GenreBadge"

export function MovieCards({movie}){
    return(
        <div
        key={movie.id || movie.title}
        style={{
          width: "450px",
          minHeight: "200px",
          borderRadius: "10px",
          display: "flex",
          background: "#FFFFFF",
          gap: "24px",
          padding: "24px",
          margin: "16px",
        }}
      >
        <img
          src={movie.image}
          alt={movie.title}
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            border: "none",
            borderRadius: "12px",
          }}
        />
        <div
          style={{
            color: "black",
            fontWeight: "bold",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div>Title: {movie.title}</div>
          <div>Year: {movie.year}</div>
          <div>Runtime: {movie.runtime}</div>
          <div>
            Genres:
            {movie.genres.map((genre, index) => (
              <GenreBadge key={index} name={genre} />
            ))}
          </div>
          <div>IMDB Ratings: {movie.imdbRating}</div>
          <div>IMDB Votes: {movie.imdbVotes}</div>
        </div>
      </div>

    )
}