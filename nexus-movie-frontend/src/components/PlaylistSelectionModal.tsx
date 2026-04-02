import { X, Plus, Check, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api.client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface PlaylistSelectionModalProps {
  movieId: number | string;
  onClose: () => void;
}

export function PlaylistSelectionModal({ movieId, onClose }: PlaylistSelectionModalProps) {
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const { data: playlists, isLoading } = useQuery({
    queryKey: ['playlists'],
    queryFn: async () => {
      const { data } = await apiClient.get('/playlists/');
      return data.results || data;
    }
  });

  const addToPlaylistMutation = useMutation({
    mutationFn: async (playlistId: string | number) => {
      // Fetch current playlist detail to get existing movies
      const { data: currentPlaylist } = await apiClient.get(`/playlists/${playlistId}/`);

      // Ensure we don't add duplicate
      const movieIds = new Set(currentPlaylist.movies || []);
      movieIds.add(Number(movieId));

      const { data } = await apiClient.patch(`/playlists/${playlistId}/`, {
        movies: Array.from(movieIds)
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      // Show success briefly then close?
      setTimeout(onClose, 800);
    }
  });

  const createPlaylistMutation = useMutation({
    mutationFn: async (title: string) => {
      const { data } = await apiClient.post('/playlists/', {
        title,
        movies: [Number(movieId)]
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      onClose();
    }
  });

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md bg-[#0D0D0F] border border-white/10 rounded-[2.5rem] p-10 mx-4 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-white tracking-tighter">Save to...</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="text-zinc-500" />
          </button>
        </div>

        <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-nexus-green" />
            </div>
          ) : (
            playlists?.map((playlist: any) => (
              <button
                key={playlist.id}
                onClick={() => addToPlaylistMutation.mutate(playlist.id)}
                disabled={addToPlaylistMutation.isPending}
                className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-nexus-green/10 border border-white/5 hover:border-nexus-green/30 rounded-2xl transition-all group"
              >
                <div className="text-left">
                  <p className="text-white font-bold group-hover:text-nexus-green transition-colors">{playlist.title}</p>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{playlist.movieCount || 0} Movies</p>
                </div>
                {addToPlaylistMutation.isPending && addToPlaylistMutation.variables === playlist.id ? (
                  <Loader2 size={18} className="animate-spin text-nexus-green" />
                ) : (
                  <Plus size={18} className="text-zinc-600 group-hover:text-nexus-green" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="mt-8 pt-8 border-t border-white/5">
          {isCreating ? (
            <div className="space-y-4">
              <input
                autoFocus
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Playlist Title (e.g. Neo-Noir Nights)"
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-nexus-green/50 transition-colors"
                onKeyDown={(e) => e.key === 'Enter' && createPlaylistMutation.mutate(newTitle)}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => createPlaylistMutation.mutate(newTitle)}
                  disabled={createPlaylistMutation.isPending || !newTitle}
                  className="flex-1 bg-nexus-green text-black font-black py-4 rounded-xl disabled:opacity-50"
                >
                  Create & Add
                </button>
                <button
                  onClick={() => setIsCreating(false)}
                  className="px-6 bg-white/5 text-white font-bold py-4 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsCreating(true)}
              className="w-full flex items-center justify-center gap-3 py-4 bg-white/5 border border-dashed border-white/10 rounded-2xl text-zinc-400 hover:text-white hover:border-white/30 transition-all font-bold"
            >
              <Plus size={20} />
              Create New Playlist
            </button>
          )}
        </div>

        <AnimatePresence>
          {addToPlaylistMutation.isSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-nexus-green flex flex-col items-center justify-center gap-4 z-50 px-10 text-center"
            >
              <div className="w-20 h-20 rounded-full border-4 border-black flex items-center justify-center bg-black">
                <Check size={40} className="text-nexus-green" strokeWidth={4} />
              </div>
              <div>
                <h3 className="text-black font-black text-3xl tracking-tighter">COLLECTION UPDATED</h3>
                <p className="text-black/70 font-bold uppercase tracking-widest text-xs mt-2">Added to your cinephile deck</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
