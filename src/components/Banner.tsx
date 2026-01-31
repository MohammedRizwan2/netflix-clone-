import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import requests from '../api/requests';
import YouTube from 'react-youtube';
import movieTrailer from 'movie-trailer';
import { useMyList } from '../context/MyListComponet';

interface Movies {
  id: number | string; 
  name?: string;
  original_name?: string;
  backdrop_path: string;
  overview: string;
}

function Banner() {
  const [movie, setMovies] = useState<Movies | null>(null);
  const [trailerUrl, setTrailerUrl] = useState<string | null>("");
  const [toast, setToast] = useState<{ show: boolean; msg: string }>({ show: false, msg: "" });

  const { addToItems, myList, removeFromItems } = useMyList();
  const isAdded = myList.some((item) => item.id === movie?.id);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(requests.fetchNetflixOriginals);
        const results = response.data.results;
        const randomMovie = results[Math.floor(Math.random() * results.length)];
        setMovies(randomMovie);
      } catch (err) {
        console.error("error fetching banner data:", err);
      }
    }
    fetchData();
  }, []);

  const handlePlay = () => {
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(movie?.title || movie?.name || movie?.original_name || "")
        .then((url: string) => {
          const urlParams = new URLSearchParams(new URL(url).search);
          setTrailerUrl(urlParams.get('v'));
        })
        .catch(() => alert("Trailer not found"));
    }
  };

  const handleToggleList = () => {
    if (!movie) return;
    if (isAdded) {
      removeFromItems(movie.id);
      triggerToast("Removed from My List");
    } else {
      addToItems(movie);
      triggerToast("Added to My List");
    }
  };

  const triggerToast = (msg: string) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: "" }), 2500);
  };

  const truncate = (string: string, n: number) => {
    return string?.length > n ? string.substr(0, n - 1) + "..." : string;
  };

  const opts: any = {
    height: "100%",
    width: "100%",
    playerVars: { autoplay: 1 },
  };

  return (
    <header 
      className="relative h-[80vh] md:h-[95vh] text-white flex flex-col justify-center"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: "center 20%",
      }}
    >
      {/* 1. Full Screen Trailer Overlay */}
      {trailerUrl && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
          <button onClick={() => setTrailerUrl("")} className="absolute top-10 right-10 z-[110] text-white text-4xl">✕</button>
          <div className="w-full h-full max-w-6xl aspect-video">
            <YouTube videoId={trailerUrl} opts={opts} className="w-full h-full" />
          </div>
        </div>
      )}

      <div className='absolute inset-0 bg-black/20 bg-gradient-to-r from-black/70 to-transparent'/>
      
      <div className='relative z-10 ml-6 md:ml-12 max-w-xl animate-fadeIn'>
        <h1 className='text-4xl md:text-6xl font-black mb-4 drop-shadow-lg'>{movie?.title || movie?.name}</h1>

        <div className='flex gap-3 mb-4'>
          {/* Play Button */}
          <button 
            onClick={handlePlay}
            className='flex items-center justify-center bg-white text-black px-6 md:px-10 py-2 rounded-md font-bold text-lg hover:bg-white/80 transition duration-200'
          >
            ▶ Play
          </button>
          
          {/* My List Button */}
          <button 
            onClick={handleToggleList}
            className='flex items-center justify-center bg-gray-500/60 text-white px-6 md:px-10 py-2 rounded-md font-bold text-lg hover:bg-gray-500/40 transition duration-200'
          >
            {isAdded ? "✓ In My List" : "+ My List"}
          </button>
        </div>

        <p className="text-sm md:text-lg font-medium leading-relaxed drop-shadow-md">
          {truncate(movie?.overview || "", 160)}
        </p>
      </div>

      <div className="absolute bottom-0 w-full h-32 bg-linear-to-t from-[#111] via-[#111]/40 to-transparent z-10" />

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-100 bg-white text-black px-6 py-3 rounded-md font-bold shadow-2xl animate-bounce">
          {toast.msg}
        </div>
      )}
    </header>
  );
}

export default Banner;