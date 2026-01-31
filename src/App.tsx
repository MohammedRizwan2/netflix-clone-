import _React, { useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomeScreen from './pages/HomeScreen';
import LoginScreen from './pages/LoginScreen';
import MovieDetails from './pages/MovieDetails';
import MyListPage from './pages/MyList';

export default function App() {
  const { user, loading } = useAuth(); // Data from your AuthContext

  if (loading) return <div className="h-screen bg-black" />; // Simple loader

  return (
    <Router>
      <Routes>
        {/* If NO user, show Login. If user EXISTS, redirect to Home */}
        <Route 
          path="/login" 
          element={!user ? <LoginScreen /> : <Navigate to="/" />} 
        />

        {/* Protected Routes: Redirect to /login if not authenticated */}
        <Route 
          path="/" 
          element={user ? <HomeScreen /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/movies/:id" 
          element={user ? <MovieDetails /> : <Navigate to="/login" />} 
        />
        <Route path="/my-list" element={<MyListPage />} />
      </Routes>
    </Router>
  );
}