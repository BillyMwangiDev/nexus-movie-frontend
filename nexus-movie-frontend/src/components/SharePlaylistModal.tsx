import { X, Facebook, Twitter, Mail, Users, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface SharePlaylistModalProps {
  playlistName: string;
  playlistId: string;
  movieCount: number;
  isPublic: boolean;
  onClose: () => void;
  onTogglePublic: () => void;
}

export function SharePlaylistModal({
  playlistName,
  playlistId,
  movieCount,
  isPublic,
  onClose,
  onTogglePublic,
}: SharePlaylistModalProps) {
  const [copied, setCopied] = useState(false);

  // Dynamic URL based on environment
  const shareUrl = `${window.location.origin}/playlist/${playlistId}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#0D0D0F] border border-white/10 rounded-3xl p-8 mx-4 shadow-2xl transform animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Share List</h2>
            <p className="text-zinc-500 font-medium mt-1">
              {playlistName} <span className="mx-2">•</span> {movieCount} Movies
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 transition-colors"
          >
            <X size={24} className="text-zinc-400" />
          </button>
        </div>

        {/* Visibility Toggle Section */}
        <div className={`mb-8 p-5 rounded-2xl border transition-all duration-500 ${isPublic ? 'bg-nexus-green/5 border-nexus-green/20' : 'bg-white/5 border-white/5'
          }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isPublic ? 'bg-nexus-green/20 text-nexus-green' : 'bg-zinc-800 text-zinc-500'
                }`}>
                <Users size={24} />
              </div>
              <div>
                <p className="text-white font-semibold">Public Playlist</p>
                <p className="text-sm text-zinc-500">Allow others to view and follow</p>
              </div>
            </div>

            <button
              onClick={onTogglePublic}
              className={`relative w-14 h-7 rounded-full transition-all ${isPublic ? 'bg-nexus-green' : 'bg-zinc-700'
                }`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-lg transition-all ${isPublic ? 'left-8' : 'left-1'
                }`} />
            </button>
          </div>
        </div>

        {/* Copy Link Input Group */}
        <div className="space-y-3 mb-8">
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Playlist Link</label>
          <div className="relative flex items-center">
            <input
              readOnly
              value={shareUrl}
              className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-4 pr-32 text-sm text-zinc-300 focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className={`absolute right-2 px-5 py-2 rounded-lg font-bold text-xs transition-all flex items-center gap-2 ${copied ? 'bg-nexus-green text-white' : 'bg-white text-black hover:bg-zinc-200'
                }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Social Grid */}
        <div className="grid grid-cols-3 gap-4">
          <SocialButton
            icon={<Twitter size={20} />}
            label="Twitter"
            color="#1DA1F2"
            disabled={!isPublic}
            onClick={() => {/* Twitter Logic */ }}
          />
          <SocialButton
            icon={<Facebook size={20} />}
            label="Facebook"
            color="#1877F2"
            disabled={!isPublic}
            onClick={() => {/* FB Logic */ }}
          />
          <SocialButton
            icon={<Mail size={20} />}
            label="Email"
            color="#22C55E"
            disabled={!isPublic}
            onClick={() => {/* Mail Logic */ }}
          />
        </div>
      </div>
    </div>
  );
}

// Helper Sub-component for Social Buttons
function SocialButton({ icon, label, color, disabled, onClick }: any) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all ${disabled
          ? 'opacity-20 grayscale border-white/5 cursor-not-allowed'
          : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10'
        }`}
    >
      <div style={{ color: disabled ? 'gray' : color }}>{icon}</div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{label}</span>
    </button>
  );
}