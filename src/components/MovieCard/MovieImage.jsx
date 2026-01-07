import { handleImageError } from "../../utils/imageUtils";

function MovieImage({ src, alt }) {
  return (
    <div>
      <img
        src={src}
        alt={alt}
        className="image-in-card-movie"
        onError={handleImageError}
      />
    </div>
  );
}

export default MovieImage;

