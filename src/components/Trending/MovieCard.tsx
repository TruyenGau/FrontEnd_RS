import { Link } from "react-router-dom";

export interface Movie {
  image: string;
  title: string;
  genres: string[];
  _id: string; // Add movieId here
}

const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <div className="card">
      <Link to={`/movie/${movie._id}`}>
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}/routes/media/${
            movie.image
          }`}
          alt={movie.title}
          className="w-full"
        />
        <h1>{movie._id}</h1>
        <div className="p-4 text-white">
          <h4>Title: {movie.title}</h4>
          <p>Genres: {movie.genres.join(", ")}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
