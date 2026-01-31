import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMyList } from '../context/MyListComponet';

interface MovieCardProps {
  movie: any;
  isLargeRow?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, isLargeRow }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string }>({ show: false, msg: "" });
  
  const base_url = "https://image.tmdb.org/t/p/original/";
  const navigate = useNavigate();

  // Hooks must be inside the component
  const { addToItems, myList, removeFromItems } = useMyList();
  
  // Logic to check if currently in list
  const isAdded = myList.some((item) => item.id === movie.id);

  const goToDetails = () => {
    navigate(`/movies/${movie.id}`, { state: { movie: movie } });
  };

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>; 
    if (isHovered) {
      timeout = setTimeout(() => setShouldRender(true), 400);
    } else {
      setShouldRender(false);
    }
    return () => clearTimeout(timeout);
  }, [isHovered]);

  const handleToggleList = (e: React.MouseEvent) => {
    e.stopPropagation(); 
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
    setTimeout(() => setToast({ show: false, msg: "" }), 2000);
  };

  return (
    <div 
      className="relative shrink-0 transition-all duration-300 ease-in-out cursor-pointer z-10 hover:z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Main Image Container */}
      <div className={`overflow-hidden rounded-sm transition-all duration-300 ${isLargeRow ? "h-80 w-52" : "h-40 w-70"}`}>
        <img
          className="h-full w-full object-cover"  
          onClick={goToDetails}
          src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
          alt={movie.title || movie.name}
        />
      </div>

      {/* 2. Expanded Hover Interface */}
      {shouldRender && (
        <div className="absolute top-[-20%] left-[-10%] z-50 w-[120%] bg-[#181818] rounded-md shadow-2xl transition-all duration-300 transform scale-125 origin-center shadow-black/80">
          <img className="w-full h-40 object-cover rounded-t-md" src={`${base_url}${movie.backdrop_path}`} alt="Preview" />
          
          <div className="p-4 flex flex-col space-y-3 bg-[#181818] rounded-b-md">
            <div className="flex items-center space-x-2">
              <button className="flex items-center justify-center w-8 h-8 bg-white rounded-full hover:bg-gray-200 transition">
                <span className="text-black text-[10px]">▶</span>
              </button>
              
              {/* Toggle Button */}
              <button 
                onClick={handleToggleList} 
                className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition duration-300 ${
                  isAdded ? "bg-white border-white text-black" : "bg-[#2a2a2a] border-gray-500 text-white hover:border-white"
                }`}
              >
                <span className="text-md">{isAdded ? "✓" : "+"}</span>
              </button>

              <button onClick={goToDetails} className="ml-auto flex items-center justify-center w-8 h-8 bg-[#2a2a2a] border-2 border-gray-500 rounded-full hover:border-white transition">
                <span className="text-white text-[10px]">▼</span>
              </button>
            </div>

            <div className="flex flex-col space-y-1">
               <div className="flex items-center space-x-2 text-[12px] font-semibold">
                <span className="text-green-400">98% Match</span>
                <span className="border border-gray-600 px-1 text-[8px] text-gray-300">HD</span>
              </div>
              <h2 className="text-white text-sm font-bold truncate">{movie.title || movie.name}</h2>
            </div>
          </div>
        </div>
      )}

      {/* 3. Toast Popup Notification */}
      {toast.show && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-[100] bg-white text-black px-6 py-3 rounded-md font-bold shadow-2xl animate-bounce">
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default MovieCard;