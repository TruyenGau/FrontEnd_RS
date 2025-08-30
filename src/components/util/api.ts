import axios from "./axios.customize";

export const registerApi = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string
) => {
  const urlBackend = "/v1/api/register";
  return axios.post(urlBackend, {
    name,
    email,
    password,
    confirmPassword,
  });
};

export const loginApi = (email: string, password: string) => {
  const urlBackend = "/v1/api/login";
  return axios.post(urlBackend, { email, password });
};

export const fetchAccountApi = () => {
  const urlBackend = "/v1/api/account";
  return axios.get(urlBackend);
};

export const fetchMovieApi = () => {
  const urlBackend = "/v1/api/movie";
  return axios.get(urlBackend);
};

export const fetchRecommendationsApi = async (userId: string, n: number) => {
  try {
    const response = await axios.get(`/api/recommendations/${userId}?n=${n}`);
    return response.data; // Trả về dữ liệu gợi ý phim
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};

// Fetch rated movies from the backend
export const fetchRatedMoviesApi = async (userId: string) => {
  try {
    const response = await axios.get(`/api/user/${userId}/rated-movies`);
    return response.data; // Trả về các bộ phim đã đánh giá
  } catch (error) {
    console.error("Error fetching rated movies:", error);
    throw error;
  }
};
// API để lấy thông tin chi tiết của bộ phim
export const fetchMovieDetailApi = (movieId: string) => {
  return axios.get(`/api/movie/${movieId}`);
};

// API để lấy rating của user cho bộ phim
// API để lấy rating của user cho bộ phim
export const fetchMovieRatingApi = (movieId: string, userId: string) => {
  return axios.get(`/api/rating/${movieId}?userId=${userId}`);
};

// API để gửi rating của user cho bộ phim
export const submitRatingApi = (
  movieId: string,
  rating: number,
  userId: string
) => {
  return axios.post(`/api/rating/${movieId}`, { rating, userId });
};
