import { useEffect, useState } from 'react'
import MovieCard from './MovieCard'
import { fetchMovieApi } from '../util/api';

const Index = () => {
    const [movie, setMovie] = useState([]);
    const getDataMove = async () => {
        const res = await fetchMovieApi();
        if (res) {
            setMovie(res.data)
        }
    }
    useEffect(() => {
        getDataMove();
    }, []);
    return (
        <>
            <h3 className='border-b border-primary mt-12 mb-6 pb-4'>Trending</h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-10 mb-12 '>
                {movie.map((movie, index) => <MovieCard key={index} movie={movie} />)}
            </div>
            <div className='flex justify-center hover:scale-125 transition ease-out duration-500'>
                <button className='btn'>Load more</button>
            </div>
        </>
    )
}

export default Index