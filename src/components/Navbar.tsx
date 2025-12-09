import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Sparkles, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-turquoise via-lavender to-magenta flex items-center justify-center transform transition-transform group-hover:scale-110">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
                VoiceAI
              </span>
              <span className="text-xs text-gray-600 italic">
                Éclaire tes mots, libère le sens
              </span>
            </div>
          </Link>

          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-violet transition-colors font-medium"
            >
              Accueil
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-violet transition-colors font-medium"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-violet transition-colors font-medium"
            >
              Contact
            </Link>

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-turquoise to-violet text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  title="Déconnexion"
                >
                  <LogOut className="w-5 h-5 text-gray-700" />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2 rounded-full bg-gradient-to-r from-turquoise to-violet text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all"
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
