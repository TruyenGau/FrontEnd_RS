import { BiTime } from "react-icons/bi";

export interface Movie {
    movieId: string;
    image: string;
    title: string;
    genres: string[];
}

const MovieCard = ({ movie }: { movie: Movie }) => {
    return (
        <div className="card relative bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition transform duration-200">
            <img
                src={`${import.meta.env.VITE_BACKEND_URL}/routes/media/${movie.image}`}
                alt={movie.title}
                className="w-full h-64 object-cover"
            />
            <div className="p-4 text-white">
                <h4 className="text-lg font-semibold">{movie.title}</h4>
                <p className="text-sm">{movie.genres.join(", ")}</p>
            </div>
        </div>
    );
};

export default MovieCard;
