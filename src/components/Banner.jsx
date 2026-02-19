import React, { useState, useEffect } from 'react';
import { axios, requests } from '../services/tmdb';

function Banner() {
    const [movie, setMovie] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(requests.fetchNetflixOriginals);
            setMovie(
                request.data.results[
                Math.floor(Math.random() * request.data.results.length - 1)
                ]
            );
            return request;
        }
        fetchData();
    }, []);

    function truncate(str, n) {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    return (
        <header
            className="bg-cover bg-center h-[448px] relative text-white object-contain"
            style={{
                backgroundImage: `url(
          "https://image.tmdb.org/t/p/original/${movie?.backdrop_path}"
        )`,
                backgroundPosition: "center center",
            }}
        >
            <div className="ml-[30px] pt-[140px] h-[190px]">
                <h1 className="text-[3rem] font-bold pb-[0.3rem]">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>
                <div className="banner_buttons">
                    <button className="cursor-pointer text-white outline-none border-none font-bold rounded-[0.2vw] px-[2rem] py-[0.5rem] mr-[1rem] bg-[rgba(51,51,51,0.5)] hover:text-black hover:bg-[#e6e6e6] transition-all duration-200">
                        Play
                    </button>
                    <button className="cursor-pointer text-white outline-none border-none font-bold rounded-[0.2vw] px-[2rem] py-[0.5rem] mr-[1rem] bg-[rgba(51,51,51,0.5)] hover:text-black hover:bg-[#e6e6e6] transition-all duration-200">
                        My List
                    </button>
                </div>
                <h1 className="w-[45rem] leading-[1.3] pt-[1rem] text-[0.8rem] max-w-[360px] h-[80px]">
                    {truncate(movie?.overview, 150)}
                </h1>
            </div>

            <div className="banner--fadeBottom h-[7.4rem] bg-gradient-to-t from-[#111] via-[rgba(37,37,37,0.61)] to-transparent absolute bottom-0 w-full" />
        </header>
    );
}

export default Banner;
