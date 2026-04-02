import { Search, SlidersHorizontal, Globe, HardDrive, Loader2, Plus, Check, ChevronDown, X, Calendar } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MovieCard } from '../components/MovieCard';
import { motion, AnimatePresence } from 'framer-motion';
import { apiClient } from '../services/api.client';
import { MovieService } from '../services/movie.service';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Skeleton } from '../components/common/Skeleton';
import { toast } from 'sonner';

const genres = ['All', 'Action', 'Sci-Fi', 'Drama', 'Horror', 'Comedy', 'Romance', 'Thriller', 'Fantasy'];
const sortOptions = [
  { label: 'Newest', value: 'year_desc' },
  { label: 'Oldest', value: 'year_asc' },
  { label: 'Highest Rated', value: 'rating_desc' },
  { label: 'Lowest Rated', value: 'rating_asc' },
];

export function Discovery() {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchSource, setSearchSource] = useState<'local' | 'tmdb'>('local');

  // Advanced Filters
  const [showFilters, setShowFilters] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [yearFilter, setYearFilter] = useState('');
  const [sortBy, setSortBy] = useState('year_desc');

  const { ref, inView } = useInView();

  const importMutation = useMutation({
    mutationFn: async (tmdbId: number) => {
      const { data } = await apiClient.post('/tmdb/import/', { tmdb_id: tmdbId });
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['librarySearch'] });
      toast.success(`"${data.title}" added to your library!`, {
        icon: '🎬'
      });
    }
  });

  // Library Query
  const {
    data: libraryData,
    isLoading: isLibraryLoading,
    fetchNextPage: fetchNextLibrary,
    hasNextPage: hasMoreLibrary,
    isFetchingNextPage: isFetchingMoreLibrary
  } = useInfiniteQuery({
    queryKey: ['librarySearch', searchQuery, selectedGenre, minRating, yearFilter, sortBy],
    queryFn: async ({ pageParam = 1 }) => {
      return MovieService.getMovies({
        page: pageParam,
        search: searchQuery || undefined,
        genre: selectedGenre !== 'All' ? selectedGenre : undefined,
        min_rating: minRating > 0 ? minRating : undefined,
        year: yearFilter || undefined,
        sort_by: sortBy
      });
    },
    getNextPageParam: (lastPage: any) => lastPage.next ? (lastPage.next.split('page=')[1] ? parseInt(lastPage.next.split('page=')[1]) : undefined) : undefined,
    initialPageParam: 1,
    enabled: searchSource === 'local',
  });

  // TMDB Query
  const {
    data: tmdbData,
    isLoading: isTmdbLoading,
    fetchNextPage: fetchNextTmdb,
    hasNextPage: hasMoreTmdb,
    isFetchingNextPage: isFetchingMoreTmdb
  } = useInfiniteQuery({
    queryKey: ['tmdbSearch', searchQuery],
    queryFn: async ({ pageParam = 1 }) => {
      return MovieService.searchTMDB(searchQuery, pageParam);
    },
    getNextPageParam: (lastPage: any, allPages) => {
      return lastPage.results.length > 0 ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: searchSource === 'tmdb' && searchQuery.length > 2,
  });

  useEffect(() => {
    if (inView) {
      if (searchSource === 'local' && hasMoreLibrary) fetchNextLibrary();
      if (searchSource === 'tmdb' && hasMoreTmdb) fetchNextTmdb();
    }
  }, [inView, hasMoreLibrary, hasMoreTmdb, searchSource]);

  const isSearching = (isTmdbLoading && searchSource === 'tmdb') || (isLibraryLoading && searchSource === 'local');

  const movies = useMemo(() => {
    if (searchSource === 'local') {
      return libraryData?.pages.flatMap(page => page.results || []) || [];
    }
    return tmdbData?.pages.flatMap((page: any) => page.results || []) || [];
  }, [libraryData, tmdbData, searchSource]);

  if (isSearching && movies.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
            <Skeleton key={i} className="aspect-[2/3] w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-16">
      {/* Page Header */}
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-8 bg-nexus-green rounded-full" />
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">Discover</h1>
          </div>
          <p className="text-zinc-500 font-medium max-w-lg">
            Search across the {searchSource === 'local' ? 'Nexus Database' : 'Global Movie Registry'}.
          </p>
        </div>

        <div className="bg-zinc-900/50 p-1.5 rounded-2xl border border-white/5 flex gap-1 self-start">
          <button
            onClick={() => setSearchSource('local')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${searchSource === 'local' ? 'bg-nexus-green text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            <HardDrive size={14} />
            Library
          </button>
          <button
            onClick={() => setSearchSource('tmdb')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${searchSource === 'tmdb' ? 'bg-nexus-green text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            <Globe size={14} />
            Global
          </button>
        </div>
      </header>

      {/* Control Center */}
      <div className="sticky top-24 z-40 bg-[#0D0D0F]/60 backdrop-blur-md pb-6 pt-2">
        <div className="flex flex-col gap-6">
          <div className="relative group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {isSearching ? <Loader2 className="animate-spin text-nexus-green" size={22} /> : <Search className="text-zinc-500 group-focus-within:text-nexus-green transition-colors" size={22} />}
            </div>
            <input
              type="text"
              placeholder={searchSource === 'local' ? "Search your library..." : "Search millions of movies abroad..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl pl-14 pr-6 py-5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-nexus-green/20 focus:border-nexus-green/40 transition-all shadow-2xl"
            />
          </div>

          {searchSource === 'local' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1">
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(genre)}
                      className={`px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${selectedGenre === genre
                        ? 'bg-nexus-green text-black'
                        : 'bg-white/5 text-zinc-500 hover:bg-white/10 hover:text-white border border-white/5'
                        }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center justify-center gap-2 px-6 py-2.5 border rounded-xl transition-all text-sm font-bold ${showFilters ? 'bg-nexus-green text-black border-nexus-green' : 'bg-zinc-900 border-white/10 text-white hover:bg-zinc-800'}`}
                >
                  <SlidersHorizontal size={16} />
                  Filters
                  <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Advanced Filters Sidebar Overlay */}
              <AnimatePresence>
                {showFilters && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowFilters(false)}
                      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
                    />
                    <motion.div
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                      className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0D0D0F] border-l border-white/10 z-[120] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] p-8 flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-12">
                        <div>
                          <h2 className="text-3xl font-black text-white">Advanced Search</h2>
                          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Refine your library</p>
                        </div>
                        <button onClick={() => setShowFilters(false)} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                          <X size={24} className="text-white" />
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto scrollbar-hide space-y-10 pr-2">
                        {/* Sort Order */}
                        <div className="space-y-4">
                          <label className="text-xs font-black text-white uppercase tracking-[0.2em] opacity-40">Sort Order</label>
                          <div className="grid grid-cols-2 gap-2">
                            {sortOptions.map(opt => (
                              <button
                                key={opt.value}
                                onClick={() => setSortBy(opt.value)}
                                className={`px-4 py-3 rounded-xl text-xs font-bold border transition-all ${sortBy === opt.value ? 'bg-nexus-green text-black border-nexus-green shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-white/5 border-white/5 text-zinc-400 hover:border-white/20'}`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Minimum Rating */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-black text-white uppercase tracking-[0.2em] opacity-40">Min Rating</label>
                            <span className="text-nexus-green font-black text-lg">{minRating}.0+</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="9"
                            step="1"
                            value={minRating}
                            onChange={(e) => setMinRating(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-nexus-green"
                          />
                          <div className="flex justify-between text-[10px] text-zinc-600 font-bold">
                            <span>POOR</span>
                            <span>EXCELLENT</span>
                          </div>
                        </div>

                        {/* Release Year */}
                        <div className="space-y-4">
                          <label className="text-xs font-black text-white uppercase tracking-[0.2em] opacity-40">Release Year</label>
                          <div className="relative">
                            <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                            <input
                              type="number"
                              placeholder="Any Year"
                              value={yearFilter}
                              onChange={(e) => setYearFilter(e.target.value)}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white font-bold focus:outline-none focus:border-nexus-green focus:bg-white/[0.08] transition-all"
                            />
                          </div>
                        </div>

                        {/* Quick Genres */}
                        <div className="space-y-4">
                          <label className="text-xs font-black text-white uppercase tracking-[0.2em] opacity-40">Quick Genre</label>
                          <div className="flex flex-wrap gap-2">
                            {genres.map(g => (
                              <button
                                key={g}
                                onClick={() => setSelectedGenre(g)}
                                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${selectedGenre === g ? 'bg-white text-black' : 'bg-white/5 text-zinc-500 border border-white/5'}`}
                              >
                                {g}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                        <button
                          onClick={() => {
                            setMinRating(0);
                            setYearFilter('');
                            setSortBy('year_desc');
                            setSelectedGenre('All');
                          }}
                          className="py-4 rounded-2xl bg-white/5 text-zinc-400 font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
                        >
                          Reset
                        </button>
                        <button
                          onClick={() => setShowFilters(false)}
                          className="py-4 rounded-2xl bg-nexus-green text-black font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(34,197,94,0.3)]"
                        >
                          Apply Results
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between mb-8">
          <p className="text-zinc-500 text-sm">
            Found <span className="text-white font-bold">{movies.length}</span> titles
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map((movie: any) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={`${movie.id}-${searchSource}`}
            >
              <MovieCard
                id={movie.id}
                title={movie.title}
                posterUrl={movie.poster_url || (movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '')}
                matchScore={movie.match_score}
                rating={movie.user_rating}
                renderAction={searchSource === 'tmdb' ? () => (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      importMutation.mutate(movie.id);
                    }}
                    disabled={importMutation.isPending && importMutation.variables === movie.id}
                    className="w-full py-2 bg-nexus-green text-black font-black rounded-lg text-xs flex items-center justify-center gap-2 hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    {importMutation.isSuccess && importMutation.variables === movie.id ? (
                      <>
                        <Check size={14} />
                        Saved
                      </>
                    ) : (
                      <>
                        <Plus size={14} />
                        Save to Library
                      </>
                    )}
                  </button>
                ) : undefined}
              />
            </motion.div>
          ))}
        </div>

        {/* Infinite Scroll Trigger */}
        <div ref={ref} className="h-20 mt-10">
          {(isFetchingMoreLibrary || isFetchingMoreTmdb) && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 w-full">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Skeleton key={i} className="aspect-[2/3] w-full" />
              ))}
            </div>
          )}
        </div>

        {movies.length === 0 && !isSearching && (
          <div className="flex flex-col items-center justify-center py-32 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mb-6">
              <Search size={32} className="text-zinc-600" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No matches found</h3>
          </div>
        )}
      </div>
    </div>
  );
}