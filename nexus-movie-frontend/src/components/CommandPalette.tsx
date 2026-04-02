
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Film, ArrowRight } from 'lucide-react';
import { MovieService } from '../services/movie.service';
import { Movie } from '../types';
import { motion } from 'framer-motion';

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const timeout = setTimeout(async () => {
      try {
        const { results } = await MovieService.searchTMDB(query);
        setResults(results.slice(0, 5)); // Limit to 5
        setSelectedIndex(0);
      } catch (e) {
        console.error(e);
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  const handleSelect = (movie: Movie) => {
    navigate(`/movies/${movie.id}`);
    setIsOpen(false);
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-[#0D0D0F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center px-4 py-4 border-b border-white/5 gap-3">
          <Search className="text-zinc-500" size={20} />
          <input
            autoFocus
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-500 text-lg"
            placeholder="Search movies, genres, or people..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="hidden sm:flex gap-2">
            <kbd className="px-2 py-1 bg-white/10 rounded text-[10px] text-zinc-400 font-mono">ESC</kbd>
          </div>
        </div>

        {results.length > 0 && (
          <div className="p-2">
            <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-3 py-2">Movies</div>
            {results.map((movie, index) => (
              <button
                key={movie.id}
                onClick={() => handleSelect(movie)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${index === selectedIndex ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                <div className="w-8 h-10 bg-zinc-800 rounded object-cover overflow-hidden flex-shrink-0">
                  {movie.poster_path ? (
                    <img src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Film className="w-full h-full p-2 text-zinc-600" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <div className="text-white font-medium">{movie.title}</div>
                  <div className="text-zinc-500 text-xs">{(movie.release_date || '').split('-')[0]}</div>
                </div>
                <ArrowRight size={16} className="text-zinc-600 opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        )}

        {query && results.length === 0 && (
          <div className="p-8 text-center text-zinc-500">
            No results found for "{query}"
          </div>
        )}

        {!query && (
          <div className="p-4">
            <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-3 py-2 mb-2">Suggestions</div>
            <div className="flex gap-2 px-3">
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-zinc-400 border border-white/5 hover:border-nexus-green/50 hover:text-white transition-colors cursor-pointer">Inception</span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-zinc-400 border border-white/5 hover:border-nexus-green/50 hover:text-white transition-colors cursor-pointer">Interstellar</span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-zinc-400 border border-white/5 hover:border-nexus-green/50 hover:text-white transition-colors cursor-pointer">Top Rated</span>
            </div>
          </div>
        )}

        <div className="px-4 py-2 bg-white/5 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500">
          <span>Search provided by TMDB</span>
          <div className="flex gap-4">
            <span>Navigate <strong className="text-zinc-400">↑↓</strong></span>
            <span>Select <strong className="text-zinc-400">Enter</strong></span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
