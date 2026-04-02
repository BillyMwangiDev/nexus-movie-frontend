import { Play } from 'lucide-react';
import { ImageWithFallback as ImageLoader } from './common/ImageLoader';
import { NavLink } from 'react-router-dom';
import { Film } from 'lucide-react';

interface PlaylistCardProps {
  id: number;
  title: string;
  movies: { poster_url?: string; poster_path?: string }[];
  movieCount: number;
  isPublic: boolean;
}

export function PlaylistCard({ id, title, movies, movieCount, isPublic }: PlaylistCardProps) {
  // Extract posters from the movies array (up to 4 for a grid)
  const posters = movies?.slice(0, 4).map(m => m.poster_url || (m.poster_path ? `https://image.tmdb.org/t/p/w200${m.poster_path}` : null)) || [];

  return (
    <NavLink
      to={`/playlists/${id}`}
      className="group block bg-[#1A1A1A] rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300"
    >
      {/* Visual representation of the playlist (4-poster grid) */}
      <div className="aspect-square relative overflow-hidden bg-zinc-900 border-b border-white/5">
        {posters.length > 0 ? (
          <div className="grid grid-cols-2 grid-rows-2 h-full gap-0.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-zinc-800 flex items-center justify-center overflow-hidden">
                {posters[i] ? (
                  <ImageLoader
                    src={posters[i]!}
                    alt="Movie"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <Film size={20} className="text-white/10" />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-800">
            <Film size={48} className="text-white/10" />
          </div>
        )}

        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#22C55E] flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Play size={24} fill="white" className="text-white ml-1" />
          </div>
        </div>
      </div>

      {/* Playlist Meta */}
      <div className="p-4">
        <h3 className="text-white font-bold truncate group-hover:text-[#22C55E] transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-zinc-400 text-xs">{movieCount} Titles</p>
          {isPublic && (
            <span className="text-[10px] bg-sky-500/10 text-sky-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
              Public
            </span>
          )}
        </div>
      </div>
    </NavLink>
  );
}
