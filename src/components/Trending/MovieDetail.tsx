import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchMovieDetailApi,
  fetchMovieRatingApi,
  submitRatingApi,
} from "../util/api";
import { FaStar } from "react-icons/fa";
import { useCurrentApp } from "../../context/app.context";
import "./css.css";

interface Movie {
  title: string;
  genres: string[];
  image: string;
  runtime: string;
}

const MovieDetail = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);

  const [rating, setRating] = useState<number>(0); // rating đang chọn
  const [userRating, setUserRating] = useState<number | null>(null); // rating đã lưu
  const [loading, setLoading] = useState(true);

  const { user } = useCurrentApp();

  // Lấy chi tiết phim
  const getMovieDetail = async () => {
    if (!movieId) return;
    try {
      const res = await fetchMovieDetailApi(movieId);
      if (res?.data) setMovie(res.data);
    } catch (error) {
      console.error("Lỗi lấy chi tiết phim:", error);
    } finally {
      setLoading(false);
    }
  };

  // Lấy rating của user
  const getUserRating = async () => {
    if (!movieId || !user?._id) return;
    try {
      const res = await fetchMovieRatingApi(movieId, user._id);
      if (res?.data) {
        setUserRating(res.data.rating);
        setRating(res.data.rating);
      }
    } catch (error) {
      console.error("Lỗi lấy rating user:", error);
    }
  };

  // Submit / Update rating
  const handleRating = async () => {
    if (!rating || !user?._id || !movieId) return;
    try {
      const res = await submitRatingApi(movieId, rating, user._id);
      if (res) {
        setUserRating(rating);
      }
    } catch (error) {
      console.error("Lỗi submit rating:", error);
    }
  };

  useEffect(() => {
    if (movieId) {
      getMovieDetail();
      getUserRating();
    }
  }, [movieId]);

  if (loading || !movie) {
    return <div>Loading...</div>;
  }

  return (
    <div className="movie-detail">
      {/* Poster */}
      <div className="movie-poster">
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}/routes/media/${
            movie.image
          }`}
          alt={movie.title}
          className="movie-image"
        />
      </div>

      {/* Nội dung bên phải */}
      <div className="movie-content">
        {/* Thông tin phim */}
        <div className="movie-info">
          <h2>{movie.title}</h2>
          <p>{movie.genres.join(", ")}</p>
          <p>Runtime: {movie.runtime || "N/A"}</p>
        </div>

        {/* Box Rating */}
        <div className="movie-rating">
          <h3>Rate this Movie:</h3>
          <div className="stars">
            {[...Array(5)].map((_, index) => {
              const starIndex = index + 1;
              return (
                <FaStar
                  key={starIndex}
                  className={`star ${
                    starIndex <= (rating || userRating || 0) ? "filled" : ""
                  }`}
                  onClick={() => setRating(starIndex)}
                />
              );
            })}
          </div>

          <button className="submit-btn" onClick={handleRating}>
            {userRating ? "Update Rating" : "Submit Rating"}
          </button>

          {userRating && <p>Your Rating: {userRating} / 5</p>}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
