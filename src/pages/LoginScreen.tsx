import React, { useState } from 'react';
import SignupScreen from '../components/Signup';

function LoginScreen() {
  const [signIn, setSignIn] = useState<boolean>(false);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 bg-[url('/assets/netflixbg.jpg')] bg-cover bg-center bg-no-repeat transition-transform duration-700 scale-105"
      >
        {/* Modern Gradient Overlay - Using standard Tailwind classes */}
        <div className="absolute inset-0 bg-black/40 bg-linear-to-t from-black/90 via-transparent to-black/90" />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5">
        <img 
          className="w-28 md:w-40 object-contain cursor-pointer" 
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" 
          alt="Netflix Logo" 
        />
        {!signIn && (
          <button 
            onClick={() => setSignIn(true)} 
            className="bg-[#e50914] text-white px-5 py-1.5 rounded-md font-semibold text-sm hover:bg-[#c40812] transition-colors"
          >
            Sign In
          </button>
        )}
      </nav>

      {/* Hero Content / Conditional Form */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[85vh] text-white px-6">
        {signIn ? (
          <SignupScreen />
        ) : (
          <div className="max-w-4xl text-center animate-fadeIn">
            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
              Unlimited movies, TV shows, and more
            </h1>
            <p className="text-xl md:text-2xl font-medium mb-6">
              Watch anywhere. Cancel anytime.
            </p>
            <p className="text-lg md:text-xl font-light mb-8">
              Ready to watch? Enter your email to create or restart your membership.
            </p>

            {/* Input & Button Container */}
            <div className="flex flex-col md:flex-row items-stretch justify-center gap-0 max-w-2xl mx-auto shadow-lg">
              <input 
                className="grow p-4 h-16 text-black bg-white outline-none rounded-t-md md:rounded-l-md md:rounded-tr-none text-lg border-b-2 md:border-b-0 md:border-r-2 border-[#e50914]" 
                type="email" 
                placeholder="Email address" 
              />
              <button 
                onClick={() => setSignIn(true)}
                className="px-10 h-16 bg-[#e50914] text-white text-2xl font-bold rounded-b-md md:rounded-r-md md:rounded-bl-none hover:bg-[#c40812] transition-all flex items-center justify-center whitespace-nowrap"
              >
                Get Started 
                <span className="ml-2"></span>
              </button>      
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginScreen;