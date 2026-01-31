import React from 'react';
import { useMyList } from '../context/MyListComponet';
import Navbar from '../components/Navbar';
import MovieCard from '../components/movieCard';

const MyListPage = () => {
  const { myList } = useMyList();

  return (
    <div className="bg-[#111] min-h-screen text-white overflow-x-hidden">
      <Navbar />
      
      {/* Increased top padding to prevent Navbar overlap */}
      <div className="pt-32 pb-20 px-4 md:px-12">
        <h1 className="text-3xl font-bold mb-12 ml-2">My List</h1>
        
        {myList.length > 0 ? (
          /* Key Fixes: 
             1. py-10 and -my-10 creates space for the hover expansion.
             2. gap-y-16 provides vertical breathing room for the hover height.
          */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-16 py-10 -my-10">
            {myList.map((movie) => (
              <div key={movie.id} className="flex justify-center">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500">
            <p className="text-xl">Your list is currently empty.</p>
            <button 
               onClick={() => window.history.back()}
               className="mt-4 text-white hover:underline"
            >
              Go back to browse
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListPage;