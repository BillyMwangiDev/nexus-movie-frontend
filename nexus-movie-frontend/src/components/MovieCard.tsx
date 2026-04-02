import { Star, ListPlus, Share2, Info, X, Bookmark } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { ImageWithFallback as ImageLoader } from './common/ImageLoader';
import { MatchScore } from './common/MatchScore';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface MovieCardProps {
  id: number;
  title: string;
  posterUrl?: string;
  matchScore: number;
  rating: number;
  onRate?: (id: number, rating: number) => void;
  renderAction?: () => React.ReactNode;
}

export function MovieCard({ id, title, posterUrl, matchScore, rating, onRate, renderAction }: MovieCardProps) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Handle outside click to close menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowQuickMenu(false);
      }
    }
    if (showQuickMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showQuickMenu]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowQuickMenu(true);
  };

  return (
    <div className="relative group flex-shrink-0 w-[200px]" onContextMenu={handleContextMenu}>
      <Link
        to={`/movies/${id}`}
        className="block cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setHoveredRating(0);
        }}
      >
        {/* Poster Container */}
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/5 shadow-2xl">
          <ImageLoader
            src={posterUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Cinematic Hover Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/40 to-transparent flex flex-col justify-end p-4 transition-opacity duration-300 ${isHovered && !showQuickMenu ? 'opacity-100' : 'opacity-0'}`}>
            <div className="mb-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
              <MatchScore score={matchScore} size={42} />
              <span className="text-white/50 text-[10px] uppercase font-bold tracking-widest">Match</span>
            </div>

            <div className="flex gap-1.5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onMouseEnter={() => setHoveredRating(star)}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (onRate) onRate(id, star);
                  }}
                  className="transition-transform active:scale-90 hover:scale-125"
                >
                  <Star
                    size={18}
                    className={`transition-all duration-200 ${star <= (hoveredRating || rating)
                      ? 'fill-nexus-green text-nexus-green'
                      : 'fill-white/10 text-white/20'
                      }`}
                  />
                </button>
              ))}
            </div>

            {renderAction && (
              <div className="mt-4 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                {renderAction()}
              </div>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="mt-3 px-1">
          <p className="text-[#F5F5F5] text-sm font-medium truncate group-hover:text-nexus-green transition-colors">
            {title}
          </p>
        </div>
      </Link>

      {/* Quick Action Context Menu */}
      <AnimatePresence>
        {showQuickMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[150]"
              onClick={() => setShowQuickMenu(false)}
            />
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 5 }}
              className="absolute top-4 left-4 right-4 bg-zinc-900/95 backdrop-blur-xl border border-white/20 rounded-2xl p-2 z-[160] shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="p-3 border-b border-white/10 flex items-center justify-between mb-1">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Quick Actions</span>
                <button onClick={() => setShowQuickMenu(false)} className="text-zinc-500 hover:text-white">
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => { navigate(`/movies/${id}`); setShowQuickMenu(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white text-xs font-bold transition-all"
                >
                  <Info size={16} className="text-nexus-green" />
                  View Details
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white text-xs font-bold transition-all">
                  <Bookmark size={16} className="text-nexus-green" />
                  Add to Watch Later
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white text-xs font-bold transition-all">
                  <ListPlus size={16} className="text-nexus-green" />
                  Add to Playlist
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white text-xs font-bold transition-all">
                  <Share2 size={16} className="text-nexus-green" />
                  Share Movie
                </button>
              </div>

              <div className="mt-2 p-3 bg-white/5 rounded-xl">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-3">Rate Movie</p>
                <div className="flex justify-between gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => { if (onRate) onRate(id, star); setShowQuickMenu(false); }}
                      className={`flex-1 py-1.5 rounded-md flex items-center justify-center transition-all ${star <= rating ? 'bg-nexus-green/20' : 'bg-white/5 hover:bg-white/10'}`}
                    >
                      <Star size={14} className={star <= rating ? 'fill-nexus-green text-nexus-green' : 'text-zinc-600'} />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
