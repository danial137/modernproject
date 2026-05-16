import HeroSection from "@/components/HeroSection";
import Image from "next/image";
import { useCallback } from "react";

export default function Home() {

  const fetchMovies = useCallback(() => {

    try {
      

    } catch (error) {
      console.error(error)
    }



  }, [])


  return (
    <>
      <HeroSection />
      <div className="flex flex-col m-10 mt-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-alabaster mb-3">
            Popular Right Now
          </h2>
          <p className="text-lg text-santas-gray">Explore what everyone is watching</p>
        </div>
      </div>
    </>
  );
}
