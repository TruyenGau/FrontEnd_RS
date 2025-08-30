import { useEffect, useState } from 'react';
import { fetchRecommendationsApi, fetchRatedMoviesApi } from '../util/api'; // Hàm gọi API để lấy gợi ý phim và phim đã đánh giá
import MovieCard from './MovieCardRecommen';
import { useCurrentApp } from '../../context/app.context';

interface Movie {
    movieId: string;
    title: string;
    image: string;
    genres: string[];
}

const Recommendations = () => {
    const { user } = useCurrentApp();
    const [recommendations, setRecommendations] = useState<Movie[]>([]); // Gợi ý phim
    const [ratedMovies, setRatedMovies] = useState<Movie[]>([]); // Các bộ phim đã đánh giá
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Hàm để lấy gợi ý phim từ API
    const getRecommendations = async () => {
        if (!user?._id) {
            setError("User not found.");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const res = await fetchRecommendationsApi(user._id, 4); // Gọi API lấy 4 phim gợi ý
            if (res && Array.isArray(res)) {
                setRecommendations(res); // Cập nhật danh sách phim gợi ý vào state
            } else {
                setError("Không có gợi ý phim.");
            }
        } catch (err) {
            setError("Không thể lấy gợi ý phim.");
        } finally {
            setLoading(false);
        }
    };

    // Hàm để lấy các bộ phim đã đánh giá từ API
    const getRatedMovies = async () => {
        if (!user?._id) {
            setError("User not found.");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const res = await fetchRatedMoviesApi(user._id); // Gọi API lấy các phim đã đánh giá
            if (res && Array.isArray(res)) {
                setRatedMovies(res); // Cập nhật danh sách phim đã đánh giá vào state
            } else {
                setError("Không có bộ phim đã đánh giá.");
            }
        } catch (err) {
            setError("Không thể lấy bộ phim đã đánh giá.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            getRecommendations(); // Lấy gợi ý phim khi user có thông tin
            getRatedMovies(); // Lấy các bộ phim đã đánh giá
        }
    }, [user]); // useEffect sẽ chạy lại khi user thay đổi

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <>
            <h3 className="border-b border-primary mt-12 mb-6 pb-4 bg-lime-500 inline-block p-3">Recommended Movies</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
                {recommendations.length > 0 ? (
                    recommendations.map((movie) => (
                        <MovieCard key={movie.movieId} movie={movie} />
                    ))
                ) : (
                    <div>No recommendations available</div> // Hiển thị khi không có phim gợi ý
                )}
            </div>

            <h3 className="border-b border-primary mt-12 mb-6 pb-4 bg-lime-500  inline-block p-3">Rated Movies</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
                {ratedMovies.length > 0 ? (
                    ratedMovies.map((movie) => (
                        <MovieCard key={movie.movieId} movie={movie} />
                    ))
                ) : (
                    <div>No rated movies available</div> // Hiển thị khi không có phim đã đánh giá
                )}
            </div>

            <div className="flex justify-center hover:scale-125 transition ease-out duration-500">
                <button className="btn">Load more</button>
            </div>
        </>
    );
};

export default Recommendations;
