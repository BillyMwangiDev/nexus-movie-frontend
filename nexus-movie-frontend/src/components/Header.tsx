import { Home, Search, Sparkles, BookmarkPlus, Loader2 } from 'lucide-react';
import { NotificationCenter } from './NotificationCenter';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/NEXUS.png';
import { useState, useEffect, useRef } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { MovieService } from '../services/movie.service';
import { Movie } from '../types';
import { useAuth } from '../context/AuthContext';
import { AnimatePresence, motion } from 'framer-motion';

// Verification: logo import removed to fix stale Vite cache
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 300);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const performSearch = async () => {
      if (debouncedQuery.trim().length > 2) {
        setIsSearching(true);
        try {
          const results = await MovieService.search(debouncedQuery);
          setSearchResults(results.slice(0, 5)); // Limit to 5
        } catch (error) {
          console.error("Search failed", error);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
      }
    };

    performSearch();
  }, [debouncedQuery]);

  // Click outside to close search
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'discovery', label: 'Browse', icon: Search, path: '/discovery' },
    { id: 'ai-recommendations', label: 'AI Picks', icon: Sparkles, path: '/ai-recommendations' },
    { id: 'playlists', label: 'My Lists', icon: BookmarkPlus, path: '/playlists' },
  ];

  return (
    <header
      style={{ backfaceVisibility: 'hidden' }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 will-change-[background-color,backdrop-filter,box-shadow,padding] py-4 ${scrolled
        ? 'glass-dark !py-3 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.1)]'
        : 'bg-transparent bg-gradient-to-b from-black/60 to-transparent shadow-none'
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-10 md:px-16 flex items-center h-16 md:h-20 justify-between">

        {/* Brand/Logo */}
        <NavLink to="/" className="flex items-center gap-3 mr-10 group flex-shrink-0">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="h-10 md:h-12 w-auto flex items-center"
          >
            <img
              src={logo}
              alt="Nexus"
              className="h-full w-auto object-contain drop-shadow-[0_0_8px_rgba(34,197,94,0.4)] hover:drop-shadow-[0_0_12px_rgba(34,197,94,0.6)] transition-all duration-300"
            />
          </motion.div>
        </NavLink>

        {/* Primary Nav */}
        <nav className="hidden md:flex items-center gap-6 flex-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `
                text-sm font-semibold transition-colors duration-300 whitespace-nowrap
                ${isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}
              `}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Secondary Actions */}
        <div className="flex items-center gap-6">
          {/* Search Bar */}
          <div ref={searchRef} className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-64 md:w-80' : 'w-10'}`}>
            <AnimatePresence>
              {isSearchOpen ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-full"
                >
                  <div className="relative">
                    <input
                      autoFocus
                      type="text"
                      placeholder="Titles, genres, people..."
                      className="w-full bg-black/60 border border-white/20 rounded-full py-2 pl-10 pr-4 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-nexus-green/50 backdrop-blur-md"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                    {isSearching && (
                      <Loader2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-nexus-green animate-spin" />
                    )}
                  </div>

                  {/* Live Results Dropdown */}
                  {searchResults.length > 0 && (
                    <div className="absolute top-full mt-2 w-full bg-[#1A1A1A] border border-white/10 rounded-xl overflow-hidden shadow-2xl py-2">
                      {searchResults.map(movie => (
                        <div
                          key={movie.id}
                          onClick={() => {
                            navigate(`/movies/${movie.id}`);
                            setIsSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 px-4 py-2 hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <div className="w-8 h-12 bg-zinc-800 rounded overflow-hidden flex-shrink-0">
                            {movie.poster_path && <img src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`} className="w-full h-full object-cover" />}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white truncate">{movie.title}</p>
                            <p className="text-xs text-zinc-500">{new Date(movie.release_date).getFullYear()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                <button onClick={() => setIsSearchOpen(true)} className="text-white hover:text-zinc-300 transition-colors absolute right-0">
                  <Search size={22} strokeWidth={2.5} />
                </button>
              )}
            </AnimatePresence>
          </div>

          <NotificationCenter />

          {user ? (
            <NavLink to="/profile" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-md bg-zinc-800 border border-white/10 flex items-center justify-center text-xs font-bold text-white group-hover:border-white/30 transition-all overflow-hidden">
                {user.avatar_url ? (
                  <img src={user.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
                ) : (
                  <span>{user.username[0]?.toUpperCase()}</span>
                )}
              </div>
            </NavLink>
          ) : (
            <NavLink to="/login" className="text-sm font-bold text-white hover:text-nexus-green transition-colors">
              Login
            </NavLink>
          )}
        </div>

      </div>
    </header>
  );
}