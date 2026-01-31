import React, { useEffect, useState, useRef } from 'react';
import axios from '../api/axios';
import MovieCard from './movieCard';

interface Movie {
  id: number;
  name?: string;
  title?: string;
  poster_path: string;
  backdrop_path: string;
}

interface RowProps {
  title: string;
  fetchUrl: string;
  isLargeRow?: boolean;
}



const Row: React.FC<RowProps> = ({ title, fetchUrl, isLargeRow }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
    
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.8 
        : scrollLeft + clientWidth * 0.8;

      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="group relative ml-5 text-white mb-8">
      <h2 className="text-2xl font-bold mb-2 ml-2">{title}</h2>
      
      <div className="relative flex items-center">
  
        <div 
          onClick={() => scroll('left')}
          className="absolute left-0 z-40 h-full w-12 flex items-center justify-center bg-black/40 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/60"
        >
          <span className="text-3xl font-bold transition-transform hover:scale-125">{"‹"}</span>
        </div>

  
     
<div 
  ref={rowRef} 
  className="flex items-center space-x-4 overflow-x-scroll overflow-y-visible py-35 -my-20 px-5 scroll-smooth scrollbar-hide"
>
  {movies.map((movie) => (
    <MovieCard key={movie.id} movie={movie} isLargeRow={isLargeRow} />
  ))}
</div>

    
        <div 
          onClick={() => scroll('right')}
          className="absolute right-0 z-40 h-full w-12 flex items-center justify-center bg-black/40 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/60"
        >
          <span className="text-3xl font-bold transition-transform hover:scale-125">{"›"}</span>
        </div>
      </div>
    </div>
  );
};

export default Row;