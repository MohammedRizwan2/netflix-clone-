import _React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import YouTube from 'react-youtube';
import movieTrailer from 'movie-trailer';
import Navbar from '../components/Navbar';

function MovieDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const movie = state?.movie;
  const [trailerUrl, setTrailerUrl] = useState<string | null>("");
  const base_url = "https://image.tmdb.org/t/p/original/";

  const playTrailer = () => {
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(movie?.title || movie?.name || "")
        .then((url: string) => {
          const urlParams = new URLSearchParams(new URL(url).search);
          setTrailerUrl(urlParams.get('v'));
        })
        .catch(() => alert("Trailer not found"));
    }
  };

  
  const opts: any = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      modestbranding: 1,
      rel: 0,
    },
  };

  return (
    <div className="text-white bg-[#111] min-h-screen relative overflow-x-hidden">
      <Navbar />

      <button 
        onClick={() => navigate(-1)} 
        className="fixed top-20 left-6 z-[60] flex items-center justify-center w-10 h-10 bg-black/60 rounded-full hover:bg-white hover:text-black transition-all duration-300"
      >
        <span className="text-2xl">←</span>
      </button>

      {/* 2. Hero Background */}
      <div className="relative h-[80vh] w-full">
        <img 
          className="w-full h-full object-cover"
          src={`${base_url}${movie?.backdrop_path}`} 
          alt={movie?.title} 
        />
        {/* Gradients for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
        
        <div className="absolute bottom-20 left-10 md:left-20 max-w-2xl z-10 animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-black mb-6 drop-shadow-2xl">
            {movie?.title || movie?.name}
          </h1>
          
          <div className="flex space-x-4 mb-8">
            <button 
              onClick={playTrailer}
              className="bg-white text-black px-12 py-3 rounded-md font-bold text-xl hover:bg-gray-300 transition-all flex items-center gap-2"
            >
              <span>▶</span> Play Trailer
            </button>
            <button className="bg-gray-500/50 text-white px-8 py-3 rounded-md font-bold text-xl hover:bg-gray-500/30 transition-all">
              + My List
            </button>
          </div>

          <p className="text-lg md:text-xl leading-relaxed text-gray-200 drop-shadow-md">
            {movie?.overview}
          </p>
        </div>
      </div>

      {trailerUrl && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-fadeIn">
  
          <button 
            onClick={() => setTrailerUrl("")}
            className="absolute top-10 right-10 z-[110] text-white text-4xl font-light hover:scale-125 transition-transform"
          >
            ✕
          </button>
          
          <div className="w-full h-full max-w-6xl aspect-video px-4">
            <YouTube videoId={trailerUrl} opts={opts} className="w-full h-full" />
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;