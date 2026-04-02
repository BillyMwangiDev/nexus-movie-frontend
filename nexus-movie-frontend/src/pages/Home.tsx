import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MovieService } from '../services/movie.service';
import { useAuth } from '../context/AuthContext';
import { HeroSection } from '../components/HeroSection';
import { SkeletonRail } from '../components/SkeletonRail';
import { MovieRail } from '../components/MovieRail';
import { motion } from 'framer-motion';
import { Movie } from '../types';

export function Home() {
  const { isAuthenticated } = useAuth();

  const { data: trending, isLoading: trendingLoading } = useQuery({
    queryKey: ['movies', 'trending'],
    queryFn: MovieService.getTrending
  });

  const { data: recommended, isLoading: recommendedLoading } = useQuery({
    queryKey: ['movies', 'recommendations'],
    queryFn: MovieService.getRecommendations,
    enabled: isAuthenticated
  });

  const { data: topRated, isLoading: topRatedLoading } = useQuery({
    queryKey: ['movies', 'top_rated'],
    queryFn: MovieService.getTopRated
  });

  const { data: recent, isLoading: recentLoading } = useQuery({
    queryKey: ['movies', 'recent'],
    queryFn: MovieService.getRecent
  });

  const featuredMovie = useMemo(() => {
    const pool = (recommended?.length ? recommended : trending) || [];
    if (pool.length === 0) return null;
    // Pick a random movie from the first 10 items to ensure high quality/relevance
    const limit = Math.min(pool.length, 10);
    const randomIndex = Math.floor(Math.random() * limit);
    return pool[randomIndex];
  }, [trending, recommended]);

  // Helper to ensure strict types for MovieRail
  const sanitizeMovies = (movies?: Movie[]) => {
    return (movies || []).map(m => ({
      ...m,
      match_score: m.match_score || 0,
      user_rating: m.user_rating || 0,
      posterUrl: m.poster_url || (m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : undefined)
    }));
  };

  return (
    <div className="bg-[#0D0D0F]">
      {featuredMovie ? (
        <HeroSection
          id={featuredMovie.id}
          title={featuredMovie.title}
          year={new Date(featuredMovie.release_date).getFullYear() || new Date().getFullYear()}
          rating={featuredMovie.adult ? 'R' : 'PG-13'}
          duration="2h 15min"
          matchScore={featuredMovie.match_score || 0}
          posterUrl={featuredMovie.poster_url || (featuredMovie.poster_path ? `https://image.tmdb.org/t/p/original${featuredMovie.poster_path}` : undefined)}
          backdropPath={featuredMovie.backdrop_path ? `https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}` : undefined}
          description={featuredMovie.overview}
        />
      ) : (
        <div className="h-[90vh] bg-zinc-900 animate-pulse" />
      )}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[1440px] mx-auto px-6 md:px-12 -mt-16 relative z-10 pb-20 space-y-12"
      >
        <div className="relative">
          <div className="absolute -inset-x-20 -top-20 h-64 bg-nexus-green/5 blur-[120px] pointer-events-none" />
          {trendingLoading ? <SkeletonRail count={6} /> : <MovieRail title="Trending Now" movies={sanitizeMovies(trending)} />}
        </div>

        {/* Personalized Recommendations - Only for Authenticated Users */}
        {isAuthenticated && (
          <>
            {recommendedLoading ? <SkeletonRail count={6} /> : (
              <MovieRail
                title="AI Picks: Based on your affinity"
                movies={sanitizeMovies(recommended)}
              />
            )}
          </>
        )}

        <div className="py-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {topRatedLoading ? <SkeletonRail count={6} /> : <MovieRail title="Global Top Rated" movies={sanitizeMovies(topRated)} />}

        {recentLoading ? <SkeletonRail count={6} /> : <MovieRail title="Recently Added" movies={sanitizeMovies(recent)} />}

      </motion.div>
    </div>
  );
}