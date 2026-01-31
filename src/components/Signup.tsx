import React, { useRef, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

const SignupScreen: React.FC = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>("");
  const [isSignIn, setIsSignIn] = useState<boolean>(true);

  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";

    if (isSignIn) {
    
      signInWithEmailAndPassword(auth, email, password)
        .then(() => navigate("/"))
        .catch((err) => setError("Invalid email or password."));
    } else {
    
      createUserWithEmailAndPassword(auth, email, password)
        .then(() => navigate("/"))
        .catch((err) => setError(err.message));
    }
  };

  return (
    <div className="max-w-md p-8 md:p-14 mx-auto bg-black/80 rounded-md shadow-lg transition-all duration-500">
      <form className="flex flex-col">
      
        <h1 className="text-left text-3xl font-bold mb-6">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h1>

        {error && (
          <p className="text-[#e80303] text-sm py-2 px-3 mb-4 bg-[#333] border-b-2 border-[#e80303] rounded">
            {error}
          </p>
        )}

        <input 
          ref={emailRef}
          className="h-12 mb-4 p-4 rounded bg-[#333] outline-none text-white focus:ring-2 focus:ring-gray-500"
          placeholder="Email" 
          type="email" 
        />
        <input 
          ref={passwordRef}
          className="h-12 mb-4 p-4 rounded bg-[#333] outline-none text-white focus:ring-2 focus:ring-gray-500"
          placeholder="Password" 
          type="password" 
        />

    
        <button 
          type="submit" 
          onClick={handleAuth}
          className="h-12 mt-4 rounded bg-[#e50914] text-white font-bold hover:bg-[#c40812] transition"
        >
          {isSignIn ? "Sign In" : "Sign Up"}
        </button>

     
        <div className="text-left mt-8 text-gray-500">
          <span className="text-gray-400">
            {isSignIn ? "New to Netflix? " : "Already have an account? "}
          </span>
          <span 
            className="text-white hover:underline cursor-pointer font-medium" 
            onClick={() => {
                setIsSignIn(!isSignIn);
                setError(""); 
            }}
          >
            {isSignIn ? "Sign Up now." : "Sign In now."}
          </span>
        </div>
      </form>
    </div>
  );
};

export default SignupScreen;