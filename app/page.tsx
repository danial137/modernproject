"use client";

import HeroSection from "@/components/HeroSection";
import { API_URL, IMAGE_PATH } from "@/constants";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchMovies = async (query = "") => {
      try {
        const response = await fetch(
          query
            ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}`
            : `${API_URL}/discover/movie?page=${page}`,
          {
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
            },
          }
        );

        const data = await response.json();
        if (query) {
          setMovies(data.results || []);
        } else {
      
          setMovies((prev) => {
            const allMovies = [...prev, ...(data.results || [])];

            const uniqueMovies = allMovies.filter(
              (movie, index, self) =>
                index === self.findIndex((m) => m.id === movie.id)
            );

            return uniqueMovies;
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovies(searchTerm);
  }, [page, searchTerm]);

  return (
    <>
      <HeroSection
        movies={movies.slice(0, 5)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="flex flex-col m-10 mt-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-alabaster mb-3">
            {searchTerm ? "Search Results" : "All Movies"}
          </h2>

          <p className="text-lg text-santas-gray">
            {searchTerm
              ? `Results for "${searchTerm}"`
              : "Explore all movies"}
          </p>
        </div>

        <div className="grid grid-cols-5 gap-6">
          {movies.map((movie) => (
            <div key={`${movie.id}-${movie.title}`} className="group">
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

                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-xl bg-black/70 px-2.5 py-1 backdrop-blur-sm">
                  <Star className="h-3.5 w-3.5 text-saffron fill-saffron" />

                  <span className="text-sm font-semibold text-white">
                    {movie.vote_average?.toFixed(1)}
                  </span>
                </div>

                <div className="absolute inset-0 bg-linear-to-t from-woodsmoke via-woodsmoke/80 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="line-clamp-4 text-sm text-white/90 text-center">
                    {movie.overview}
                  </p>
                </div>
              </div>

              <div className="mt-3 px-1">
                <h3 className="font-semibold transition-colors group-hover:text-red-500">
                  {movie.title}
                </h3>

                <p className="text-sm text-santas-gray">
                  {movie.release_date?.split("-")[0]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {!searchTerm && (
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="bg-red-600 hover:bg-red-700 transition-all text-white px-6 py-3 rounded-xl mt-10 mx-auto"
          >
            Load More
          </button>
        )}
      </div>
    </>
  );
}