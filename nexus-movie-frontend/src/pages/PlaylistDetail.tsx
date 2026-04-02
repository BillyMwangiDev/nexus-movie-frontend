import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PlaylistService } from '../services/playlist.service';
import { MovieCard } from '../components/MovieCard';
import { Movie } from '../types';
import { ArrowLeft, Trash2, Edit2, Play, Share2, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { EditPlaylistModal } from '../components/EditPlaylistModal';

export function PlaylistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const playlistId = id ? parseInt(id, 10) : 0;
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data: playlist, isLoading } = useQuery({
    queryKey: ['playlist', playlistId],
    queryFn: async () => {
      const data = await PlaylistService.read(playlistId);
      return (data as any).results?.[0] || data;
    },
    enabled: !!playlistId
  });

  const removeMovieMutation = useMutation({
    mutationFn: (movieId: number) => PlaylistService.removeMovie(playlistId, movieId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlist', playlistId] });
    }
  });

  const deletePlaylistMutation = useMutation({
    mutationFn: () => PlaylistService.delete(playlistId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      navigate('/playlists');
    }
  });

  const handleDeletePlaylist = () => {
    if (confirm('Are you sure you want to delete this ENTIRE playlist?')) {
      deletePlaylistMutation.mutate();
    }
  };

  // Placeholder for movies until the API returns them in the details
  // Assuming 'posters' was just strings, but for detail we need full movie objects
  // If the API doesn't return full movies, we might need to fetch them or the API should change
  const movies = playlist?.movies || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-nexus-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!playlist) return <div className="text-white pt-32 text-center">Playlist not found</div>;

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-16">
      <button
        onClick={() => navigate('/playlists')}
        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        Back to Playlists
      </button>

      <div className="relative bg-zinc-900/50 border border-white/5 rounded-3xl p-8 mb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-green/5 blur-[100px] -mr-20 -mt-20" />

        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-64 aspect-square rounded-2xl bg-zinc-800 overflow-hidden shadow-2xl flex-shrink-0 grid grid-cols-2 gap-1 p-1">
            {(playlist.movies || []).slice(0, 4).map((m: Movie, i: number) => (
              <img key={i} src={m.poster_url || `https://image.tmdb.org/t/p/w500${m.poster_path}`} className="w-full h-full object-cover rounded-lg" alt="" />
            ))}
            {(!playlist.movies || playlist.movies.length === 0) && (
              <div className="col-span-2 w-full h-full flex items-center justify-center text-zinc-600">
                <Film size={48} />
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-black text-white mb-2">{playlist.name}</h1>
                <p className="text-zinc-400 max-w-2xl">{playlist.description || "No description provided."}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="p-3 bg-zinc-800 rounded-xl hover:bg-zinc-700 text-white transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={handleDeletePlaylist}
                  className="p-3 bg-zinc-800 rounded-xl hover:bg-red-500/10 hover:text-red-500 text-zinc-400 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-zinc-500 mb-8">
              <span>{playlist.movie_count || movies.length} Movies</span>
              <span>Updated {playlist.updated_at ? new Date(playlist.updated_at).toLocaleDateString() : 'Recently'}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${playlist.is_public ? 'bg-green-500/10 text-green-500' : 'bg-zinc-800 text-zinc-400'}`}>
                {playlist.is_public ? 'Public' : 'Private'}
              </span>
            </div>

            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-8 py-3 bg-nexus-green text-black font-black rounded-xl hover:scale-105 transition-transform">
                <Play size={18} fill="currentColor" />
                Play All
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors">
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Movies in this Collection</h2>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            <AnimatePresence mode="popLayout">
              {movies.map((movie: Movie) => (
                <motion.div
                  layout
                  key={movie.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <MovieCard
                    id={movie.id}
                    title={movie.title}
                    posterUrl={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : ''}
                    matchScore={(movie.match_score || (movie.vote_average * 10)) || 0}
                    rating={(movie.vote_average || 0) / 2}
                    renderAction={() => (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (confirm('Remove from playlist?')) removeMovieMutation.mutate(movie.id);
                        }}
                        className="w-full py-2 bg-red-500/90 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    )}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-white/10 rounded-3xl bg-white/5">
            <p className="text-zinc-500">This playlist is empty. Go explore and add some movies!</p>
            <button onClick={() => navigate('/discovery')} className="mt-4 text-nexus-green font-bold hover:underline">Go to Discovery</button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isEditModalOpen && playlist && (
          <EditPlaylistModal
            playlist={playlist}
            onClose={() => setIsEditModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
