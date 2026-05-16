"use client";

import HeroSection from "@/components/HeroSection";
import { API_URL, IMAGE_PATH } from "@/constants";
import { useEffect, useState } from "react";

export default function Home() {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          `${API_URL}/discover/movie?page=${page}`,
          {
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
            },
          }
        );

        const data = await response.json();
        setMovies((prev) => [...prev, ...(data.results || [])]);

      } catch (error) {
        console.error(error);
      }
    };

    fetchMovies();
  }, [page]);

  return (
    <>
      <HeroSection />

      <div className="flex flex-col m-10 mt-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-alabaster mb-3">
            All Movies
          </h2>

          <p className="text-lg text-santas-gray">
            Explore all movies
          </p>
        </div>

        <div className="grid grid-cols-5 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="group">
              <div className="relative overflow-hidden cursor-pointer rounded-xl">
                <img
                  className="group-hover:scale-110 duration-500 h-full w-full object-cover"
                  src={
                    movie.poster_path
                      ? `${IMAGE_PATH}${movie.poster_path}`
                      : "/placeholder-img.svg"
                  }
                  alt={movie.title}
                />
              </div>

              <h3 className="text-white mt-3 font-semibold">
                {movie.title}
              </h3>
            </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="bg-red-600 hover:bg-red-700 transition-all text-white px-6 py-3 rounded-xl mt-10 mx-auto"
        >
          Load More
        </button>
      </div>
    </>
  );
}