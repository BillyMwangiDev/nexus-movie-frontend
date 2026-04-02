import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PlaylistService } from '../services/playlist.service';
import { Playlist } from '../types';

interface EditPlaylistModalProps {
  playlist: Playlist;
  onClose: () => void;
}

export function EditPlaylistModal({ playlist, onClose }: EditPlaylistModalProps) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(playlist.name);
  const [description, setDescription] = useState(playlist.description || '');
  const [isPublic, setIsPublic] = useState(playlist.visibility === 'public');

  const mutation = useMutation({
    mutationFn: () => PlaylistService.update(playlist.id, { name, description, is_public: isPublic }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlist', Number(playlist.id)] });
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      onClose();
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    mutation.mutate();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative z-10 w-full max-w-md bg-[#0D0D0F] border border-white/10 rounded-3xl p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-white">Edit Playlist</h2>
          <button
            onClick={onClose}
            className="p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-nexus-green/50 transition-colors"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-nexus-green/50 transition-colors resize-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="public"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="w-5 h-5 accent-nexus-green bg-zinc-900 border-white/10 rounded focus:ring-nexus-green"
            />
            <label htmlFor="public" className="text-sm font-medium text-zinc-400 select-none cursor-pointer">Make this playlist public</label>
          </div>

          <button
            type="submit"
            disabled={!name || mutation.isPending}
            className="w-full py-4 bg-nexus-green text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
          >
            {mutation.isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
