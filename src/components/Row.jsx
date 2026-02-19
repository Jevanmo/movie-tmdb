import React, { useState, useEffect } from 'react';
import { axios } from '../services/tmdb';

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow }) {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(fetchUrl);
            setMovies(request.data.results);
            return request;
        }
        fetchData();
    }, [fetchUrl]);

    return (
        <div className="ml-[20px] text-white">
            <h2 className="text-2xl font-bold">{title}</h2>

            <div className="flex overflow-y-hidden overflow-x-scroll p-5 no-scrollbar">
                {movies.map((movie) => (
                    <img
                        key={movie.id}
                        className={`object-contain w-full max-h-[100px] mr-[10px] transition-transform duration-450 hover:scale-105 ${isLargeRow && "max-h-[250px] hover:scale-110"}`}
                        src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path
                            }`}
                        alt={movie.name}
                    />
                ))}
            </div>
        </div>
    );
}

export default Row;
