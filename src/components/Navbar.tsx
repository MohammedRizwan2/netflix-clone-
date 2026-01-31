import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Using your AuthContext

function Navbar() {
  const [show, handleShow] = useState<boolean>(false);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const transitionNavBar = () => {
    if (window.scrollY > 100) {
      handleShow(true);
    } else {
      handleShow(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", transitionNavBar);
    return () => window.removeEventListener("scroll", transitionNavBar);
  }, []);

  const handleSignOut = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className={`fixed top-0 w-full h-16 z-50 px-4 md:px-12 flex items-center justify-between transition-all duration-500 ease-in ${show ? "bg-[#141414]" : "bg-transparent bg-gradient-to-b from-black/70 to-transparent"}`}>
      
   
      <div className='flex items-center space-x-2 md:space-x-8'>
        <img 
          onClick={() => navigate('/')}
          className="w-20 md:w-28 object-contain cursor-pointer" 
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" 
          alt="Netflix Logo" 
        />
        
        <ul className="hidden lg:flex space-x-4 text-sm font-light text-[#e5e5e5]">
          <li  onClick={() => navigate('/')}  className="cursor-pointer font-semibold text-white hover:text-[#b3b3b3] transition duration-300">Home</li>
          <li className="cursor-pointer hover:text-[#b3b3b3] transition duration-300">TV Shows</li>
          <li className="cursor-pointer hover:text-[#b3b3b3] transition duration-300">Movies</li>
          <li className="cursor-pointer hover:text-[#b3b3b3] transition duration-300">New & Popular</li>
          <li onClick={() => navigate('/my-list')} className="cursor-pointer hover:text-[#b3b3b3] transition duration-300">My List</li>
        </ul>
      </div>

      
      <div className='flex items-center space-x-4 ml-auto'>
        <button className='hidden sm:inline text-white text-sm'>Search</button>
        <p className='hidden lg:inline text-white text-sm'>Kids</p>
        
      
        <div 
          className="relative flex items-center group cursor-pointer"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <img 
            className='w-8 h-8 rounded-sm' 
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
            alt="User Profile" 
          />
          <span className={`text-white text-[10px] ml-2 transition-transform duration-300 ${showDropdown ? 'rotate-180' : 'rotate-0'}`}>
            ▼
          </span>

        
          {showDropdown && (
            <div className="absolute top-8 right-0 w-44 bg-black/90 border border-gray-700 pt-5 py-3 shadow-2xl animate-fadeIn">
              <div className="px-4 py-2 text-xs text-gray-300 hover:text-white hover:underline">
                Manage Profiles
              </div>
              <div className="px-4 py-2 text-xs text-gray-300 hover:text-white hover:underline border-b border-gray-700 pb-3">
                Account
              </div>
              <div 
                onClick={handleSignOut}
                className="px-4 py-2 mt-2 text-xs text-white font-bold hover:underline"
              >
                Sign out of Netflix
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;