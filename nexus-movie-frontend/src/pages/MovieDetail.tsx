import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MovieService } from '../services/movie.service';
import { Star, Clock, Calendar, Play, Plus, Check, ChevronLeft, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { MatchScore } from '../components/common/MatchScore';
import { LikeButton } from '../components/common/LikeButton';
import { MovieRail } from '../components/MovieRail';
import { ImageWithFallback as ImageLoader } from '../components/common/ImageLoader';
import { PlaylistSelectionModal } from '../components/PlaylistSelectionModal';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { Movie } from '../types';

export function MovieDetail() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [hoveredStar, setHoveredStar] = useState(0);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  // Parse ID safely
  const movieId = id ? parseInt(id, 10) : 0;

  const { data: movie, isLoading } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => MovieService.getMovieDetail(movieId),
    enabled: !!movieId
  });

  const trailer = movie?.videos?.results?.find(
    (v: any) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
  );

  const ratingMutation = useMutation({
    mutationFn: (rating: number) => MovieService.rateMovie(movieId, rating),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movie', movieId] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    }
  });

  const handleRate = (val: number) => {
    ratingMutation.mutate(val);
  };

  const { data: similarMovies } = useQuery({
    queryKey: ['movie', movieId, 'similar'],
    queryFn: () => MovieService.getSimilar(movieId),
    enabled: !!movieId
  });

  // Fetch Match Score
  const { data: matchData } = useQuery({
    queryKey: ['movie', id, 'match'],
    queryFn: () => MovieService.getMatchScore(id!),
    enabled: !!id
  });



  const sanitizeMovies = (movies?: Movie[]) => {
    return (movies || []).map(m => ({
      ...m,
      match_score: m.match_score || 0,
      user_rating: m.user_rating || 0
    }));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0D0D0F]">
        <div className="w-12 h-12 border-4 border-nexus-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!movie) return null;

  const matchScore = matchData?.match_score || movie.match_score || 0;

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-white">
      {/* Backdrop Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <ImageLoader
          src={movie.backdrop_path?.startsWith('http') ? movie.backdrop_path : `https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}`}
          className="w-full h-full object-cover opacity-40"
          alt={movie.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-transparent to-transparent" />

        <Link
          to="/"
          className="absolute top-24 left-8 p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all z-20 group"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Content Section */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 -mt-64 relative z-10 pb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Poster Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full lg:w-80 flex-shrink-0"
          >
            <div className="aspect-[2/3] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
              <ImageLoader src={movie.poster_url || (movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : undefined)} className="w-full h-full object-cover" alt={movie.title} />
            </div>
          </motion.div>

          {/* Info Column */}
          <div className="flex-1 pt-12 lg:pt-32">
            <div className="flex items-center gap-4 mb-6">
              <MatchScore score={matchScore} />
              <div>
                <p className="text-nexus-green font-black uppercase tracking-widest text-xs">Nexus Match</p>
                <p className="text-zinc-500 text-xs font-bold uppercase">Based on your taste</p>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">{movie.title}</h1>

            <div className="flex flex-wrap items-center gap-6 mb-8 text-zinc-400 font-bold uppercase tracking-widest text-xs">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
              {movie.runtime && (
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}min</span>
                </div>
              )}
              <div className="px-2 py-0.5 border border-zinc-700 rounded text-[10px]">
                {movie.adult ? 'R' : 'PG-13'}
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-[0.9]">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-4 mb-12">
              <button className="flex items-center gap-3 px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-nexus-green hover:text-white transition-all shadow-[0_0_30px_rgba(34,197,94,0)] hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                <Play size={20} fill="currentColor" />
                Play Now
              </button>
              {trailer && (
                <button
                  onClick={() => setIsTrailerOpen(true)}
                  className="flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all"
                >
                  <Play size={20} />
                  Watch Trailer
                </button>
              )}
              <LikeButton
                isLiked={movie.user_rating === 5}
                onLike={(liked) => {
                  if (liked) handleRate(5);
                  else handleRate(0); // Treat unlike as 0 or remove rating
                }}
              />
              <button
                onClick={() => setShowPlaylistModal(true)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 backdrop-blur-md transition-all border border-white/10"
              >
                <Plus size={20} />
                Add to Playlist
              </button>
            </div>

            {/* User Interaction: Ratings */}
            <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-[2rem] backdrop-blur-xl relative overflow-hidden">
              <AnimatePresence>
                {ratingMutation.isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute inset-0 bg-nexus-green flex items-center justify-center gap-3 z-20"
                  >
                    <Check size={32} className="text-black" strokeWidth={3} />
                    <span className="text-black font-black text-xl uppercase tracking-widest">Rating Saved</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="text-white font-black text-xl mb-4 tracking-tight">How would you rate it?</h3>
              <div
                className="flex gap-2"
                onMouseLeave={() => setHoveredStar(0)}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    className="p-1 hover:scale-125 transition-transform group"
                    onMouseEnter={() => setHoveredStar(star)}
                    onClick={() => handleRate(star)}
                    disabled={ratingMutation.isPending}
                  >
                    <Star
                      size={28}
                      className={`${star <= (hoveredStar || movie.user_rating || 0)
                        ? 'fill-nexus-green text-nexus-green'
                        : 'text-zinc-700'} group-hover:text-nexus-green transition-colors ${ratingMutation.isPending ? 'opacity-50' : ''}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similarMovies && similarMovies.length > 0 && (
          <div className="mt-32">
            <MovieRail title="More Like This" movies={sanitizeMovies(similarMovies)} />
          </div>
        )}
      </div>

      {/* Similar Movies Section */}
      <div className="mt-24 px-8 lg:px-16 pb-24 border-t border-white/5 pt-24 bg-gradient-to-b from-transparent to-black">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-nexus-green/20 flex items-center justify-center">
              <Sparkles size={20} className="text-nexus-green" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">Similar Discoveries</h2>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">AI Powered Recommendations</p>
            </div>
          </div>
          <MovieRail
            title=""
            movies={similarMovies || []}
          />
        </div>
      </div>

      <AnimatePresence>
        {showPlaylistModal && movieId && (
          <PlaylistSelectionModal
            movieId={movieId}
            onClose={() => setShowPlaylistModal(false)}
          />
        )}
        {trailer && (
          <VideoPlayerModal
            isOpen={isTrailerOpen}
            onClose={() => setIsTrailerOpen(false)}
            videoKey={trailer.key}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
