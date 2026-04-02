import { useRef } from 'react';
import { MovieCard } from './MovieCard';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';

interface MovieRailProps {
  title: string;
  movies: Movie[];
  explorePath?: string;
}

export function MovieRail({ title, movies, explorePath = '/discovery' }: MovieRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-12 relative group/rail px-8 lg:px-16">
      {/* Rail Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-[#F5F5F5] tracking-tight">{title}</h2>
        <Link
          to={explorePath}
          className="flex items-center gap-1 text-[#A1A1AA] hover:text-[#22C55E] transition-colors group"
        >
          <span className="text-xs font-bold uppercase tracking-widest">Explore All</span>
          <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Container with Scroll Buttons */}
      <div className="relative">
        {/* Left Arrow (Visible only on hover of the rail) */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-4 lg:-left-8 top-0 bottom-6 z-40 w-12 bg-black/40 opacity-0 group-hover/rail:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm"
        >
          <ChevronLeft size={32} className="text-white hover:scale-125 transition-transform" />
        </button>

        {/* The Rail */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide py-10 px-4 scroll-smooth"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterUrl={movie.poster_url || (movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : undefined)}
              matchScore={movie.match_score || 0}
              rating={movie.user_rating || 0}
            />
          ))}
          {/* View More Card at the end */}
          <Link
            to={explorePath}
            className="flex-shrink-0 w-[200px] aspect-[2/3] bg-white/5 border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center group/more hover:border-nexus-green/50 hover:bg-nexus-green/5 transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mb-4 group-hover/more:scale-110 group-hover/more:bg-nexus-green transition-all">
              <ChevronRight size={24} className="text-zinc-500 group-hover/more:text-black transition-colors" />
            </div>
            <span className="text-white font-bold text-sm">View More</span>
          </Link>

          {/* Padding at the end */}
          <div className="w-8 flex-shrink-0" />
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute -right-4 lg:-right-8 top-0 bottom-6 z-40 w-12 bg-black/40 opacity-0 group-hover/rail:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm"
        >
          <ChevronRight size={32} className="text-white hover:scale-125 transition-transform" />
        </button>

        {/* Right Fade Gradient */}
        <div className="absolute right-0 top-0 bottom-6 w-32 bg-gradient-to-l from-[#0D0D0F] to-transparent pointer-events-none z-30" />
      </div>
    </div>
  );
}