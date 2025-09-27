import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Heart } from 'lucide-react';

const Header = () => {
  const { user, signOut } = useAuth();
  
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-red-600" />
            <span className="text-2xl font-bold text-gray-900">BloodBridge</span>
          </Link>
          <nav className="space-x-4">
            {user ? (
              <button
                onClick={signOut}
                className="text-gray-600 hover:text-red-600 transition-colors"
              >
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-red-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors">
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;