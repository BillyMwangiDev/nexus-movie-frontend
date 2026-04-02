import { Plus, Play, Trash2, Share2, Clock, Film, Sparkles, Loader2 } from 'lucide-react';
import { PlaylistCard } from '../components/PlaylistCard';
import { SharePlaylistModal } from '../components/SharePlaylistModal';
import { CreatePlaylistModal } from '../components/CreatePlaylistModal';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PlaylistService } from '../services/playlist.service';
import { Playlist } from '../types';

export function Playlists() {
  const queryClient = useQueryClient();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [sharePlaylistId, setSharePlaylistId] = useState<number | null>(null);
  const [publicPlaylists, setPublicPlaylists] = useState<Set<number>>(new Set());

  const { data: playlistsData, isLoading } = useQuery({
    queryKey: ['playlists'],
    queryFn: () => PlaylistService.list()
  });

  const deleteMutation = useMutation({
    mutationFn: PlaylistService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
    }
  });

  // Ensure playlists is always an array
  const playlists = Array.isArray(playlistsData) ? playlistsData : [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-nexus-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleShareClick = (playlistId: number) => setSharePlaylistId(playlistId);
  const handleCloseShare = () => setSharePlaylistId(null);
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this playlist?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleTogglePublic = (playlistId: number) => {
    setPublicPlaylists((prev) => {
      const newSet = new Set(prev);
      newSet.has(playlistId) ? newSet.delete(playlistId) : newSet.add(playlistId);
      return newSet;
    });
  };

  const sharePlaylist = playlists.find((p: Playlist) => p.id === sharePlaylistId);

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">My Playlists</h1>
          <p className="text-zinc-500 font-medium">Your curated cinematic universes, all in one place.</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center justify-center gap-2 px-8 py-4 bg-nexus-green text-black rounded-2xl font-black shadow-[0_0_20px_rgba(34,197,94,0.2)] transition-all"
        >
          <Plus size={20} strokeWidth={3} />
          New Playlist
        </motion.button>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        <StatCard icon={<Film size={18} />} label="Total Playlists" value={playlists.length.toString()} />
        <StatCard icon={<Plus size={18} />} label="Total Movies" value={playlists.reduce((sum: number, p: Playlist) => sum + (p.movie_count || 0), 0).toString()} />
        <StatCard icon={<Clock size={18} />} label="Watch Time" value="342h" />
        <StatCard icon={<Sparkles size={18} />} label="AI Optimized" value="85%" color="text-nexus-green" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Create New Playlist Action */}
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="aspect-square bg-white/5 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center group hover:border-nexus-green/50 hover:bg-nexus-green/5 transition-all"
        >
          <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus size={28} className="text-zinc-500 group-hover:text-nexus-green" />
          </div>
          <span className="text-white font-bold">Build a Collection</span>
        </button>

        <AnimatePresence mode="popLayout">
          {playlists.map((playlist: Playlist, idx: number) => (
            <motion.div
              layout
              key={playlist.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              className="relative group"
            >
              <PlaylistCard
                id={playlist.id}
                title={playlist.name}
                movies={playlist.movies || []}
                movieCount={playlist.movie_count || (playlist.movies?.length || 0)}
                isPublic={playlist.is_public}
              />
              <div className="mt-4 flex justify-between items-center px-1">
                <div>
                  <h4 className="text-white font-bold text-sm truncate">{playlist.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{new Date(playlist.updated_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ActionButton icon={<Share2 size={14} />} onClick={() => handleShareClick(playlist.id)} />
                  <ActionButton
                    icon={deleteMutation.isPending && deleteMutation.variables === playlist.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                    onClick={() => handleDelete(playlist.id)}
                    className="hover:bg-red-500/10 hover:text-red-500"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Featured Section - The "Hero" Playlist */}
      {playlists.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 bg-gradient-to-br from-zinc-900 to-black border border-white/5 rounded-[2.5rem] p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-green/10 blur-[120px] -mr-48 -mt-48" />

          <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-72 h-72 grid grid-cols-2 gap-3 rotate-3 group-hover:rotate-0 transition-transform duration-500">
              {(playlists[0]?.movies || []).slice(0, 4).map((m: any, i: number) => (
                <img key={i} src={m.poster_url || `https://image.tmdb.org/t/p/w500${m.poster_path}`} className="w-full h-full object-cover rounded-2xl shadow-2xl border border-white/10" alt="Preview" />
              ))}
            </div>

            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <span className="bg-nexus-green/20 text-nexus-green text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Featured Deck</span>
                <span className="text-zinc-500 text-xs font-medium">Updated {new Date(playlists[0].updated_at).toLocaleDateString()}</span>
              </div>
              <h2 className="text-4xl font-black text-white mb-4">{playlists[0].name}</h2>
              <p className="text-zinc-400 max-w-xl mb-8 leading-relaxed">
                {playlists[0].description || "No description provided."}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button className="flex items-center gap-2 px-8 py-3 bg-white text-black font-black rounded-xl hover:scale-105 transition-transform">
                  <Play size={18} fill="black" />
                  Play All
                </button>
                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10" onClick={() => handleShareClick(playlists[0].id)}>
                  <Share2 size={20} />
                </button>
                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-colors" onClick={() => handleDelete(playlists[0].id)}>
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {sharePlaylist && (
        <SharePlaylistModal
          playlistName={sharePlaylist.name}
          playlistId={sharePlaylist.id.toString()}
          movieCount={sharePlaylist.movie_count || 0}
          isPublic={publicPlaylists.has(sharePlaylist.id)}
          onClose={handleCloseShare}
          onTogglePublic={() => handleTogglePublic(sharePlaylist.id)}
        />
      )}

      <AnimatePresence>
        {isCreateModalOpen && (
          <CreatePlaylistModal onClose={() => setIsCreateModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

// Internal Helper Components
function StatCard({ icon, label, value, color = "text-white" }: any) {
  return (
    <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-3xl backdrop-blur-sm">
      <div className="text-zinc-500 mb-3">{icon}</div>
      <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-1">{label}</p>
      <p className={`text-3xl font-black ${color}`}>{value}</p>
    </div>
  );
}

function ActionButton({ icon, onClick }: any) {
  return (
    <button onClick={onClick} className="w-8 h-8 rounded-lg bg-zinc-800 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-all">
      {icon}
    </button>
  );
}