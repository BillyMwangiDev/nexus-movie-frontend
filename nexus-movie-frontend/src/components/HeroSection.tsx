import { Play, Plus, Info } from 'lucide-react';
import { ImageWithFallback as ImageLoader } from './common/ImageLoader';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ReactPlayer from 'react-player/youtube';
import { MovieService } from '../services/movie.service';

interface HeroSectionProps {
  id: number;
  title: string;
  year: number;
  rating: string;
  duration: string;
  matchScore: number;
  posterUrl?: string;
  backdropPath?: string;
  description?: string;
}

export function HeroSection({
  id,
  title,
  year,
  rating,
  duration,
  matchScore,
  posterUrl,
  backdropPath,
  description,
}: HeroSectionProps) {
  const navigate = useNavigate();
  // Logic to change ring color based on score (Nexus Backend logic)
  const ringColor = matchScore >= 80 ? '#22C55E' : matchScore >= 50 ? '#EAB308' : '#EF4444';

  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (isHovered && trailerKey) {
      setShowTrailer(true);
    } else {
      timeout = setTimeout(() => setShowTrailer(false), 200);
    }
    return () => clearTimeout(timeout);
  }, [isHovered, trailerKey]);

  useEffect(() => {
    if (!id) return;
    const fetchTrailer = async () => {
      try {
        const detail = await MovieService.getMovieDetail(id);
        const videos = detail.videos?.results || [];
        const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube');
        if (trailer) setTrailerKey(trailer.key);
      } catch (e) {
        console.error("Failed to fetch trailer", e);
      }
    };
    fetchTrailer();
  }, [id]);

  // Prioritize backdrop for hero section
  const heroImage = backdropPath || posterUrl;

  return (
    <div
      className="relative h-[90vh] w-full overflow-hidden bg-[#0D0D0F] group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Poster with our Fallback Component */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${showTrailer ? 'opacity-0' : 'opacity-100'}`}>
        <ImageLoader
          src={heroImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* YouTube Player Overlay */}
      {trailerKey && showTrailer && (
        <div className="absolute inset-0 w-full h-full pointer-events-none scale-125">
          <ReactPlayer
            url={`https://www.youtube.com/watch?v=${trailerKey}`}
            playing={isHovered}
            muted={true}
            loop={true}
            controls={false}
            width="100%"
            height="100%"
            config={{
              youtube: {
                playerVars: { showinfo: 0, controls: 0, disablekb: 1, modestbranding: 1, rel: 0 }
              }
            } as any}
          />
        </div>
      )}

      {/* Gradient Overlays (The Netflix "Vibe") */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/70 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent pointer-events-none" />

      {/* Content Layer */}
      <div className="absolute bottom-0 left-0 right-0 px-8 pb-32 max-w-[1440px] mx-auto w-full z-10">
        <div className="max-w-3xl">

          {/* Match Score Badge */}
          <div className="mb-6 inline-flex items-center gap-3 bg-black/20 backdrop-blur-md p-2 pr-4 rounded-full border border-white/5">
            <div className="relative">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32" cy="32" r="28"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="4"
                />
                <circle
                  cx="32" cy="32" r="28"
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="4"
                  strokeDasharray={`${(matchScore / 100) * 176} 176`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold" style={{ color: ringColor }}>
                  {matchScore}%
                </span>
              </div>
            </div>
            <span className="text-white/90 text-sm font-semibold tracking-wide uppercase">Nexus Match</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#F5F5F5] mb-4 leading-tight drop-shadow-2xl">
            {title}
          </h1>

          <div className="flex items-center gap-4 mb-6 text-[#A1A1AA] font-medium">
            <span>{year}</span>
            <span className="w-1 h-1 bg-zinc-600 rounded-full" />
            <span className="px-2 py-0.5 border border-[#A1A1AA]/40 rounded text-xs tracking-widest uppercase">
              {rating}
            </span>
            <span className="w-1 h-1 bg-zinc-600 rounded-full" />
            <span>{duration}</span>
          </div>

          {description && (
            <p className="text-[#A1A1AA] text-lg mb-8 max-w-2xl leading-relaxed line-clamp-3">
              {description}
            </p>
          )}

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(id ? `/watch/${id}` : '#')}
              className="flex items-center gap-3 px-8 py-4 bg-white text-[#0D0D0F] rounded-xl hover:bg-[#22C55E] hover:text-white transition-all duration-300 font-bold shadow-lg"
            >
              <Play size={20} fill="currentColor" />
              Watch Now
            </button>

            <button
              onClick={() => navigate(id ? `/movies/${id}` : '#')}
              className="flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/10 text-[#F5F5F5] rounded-xl hover:bg-white/20 transition-all font-semibold"
            >
              <Info size={20} />
              More Info
            </button>

            <button className="flex items-center gap-3 px-4 py-4 bg-white/10 backdrop-blur-md border border-white/10 text-[#F5F5F5] rounded-xl hover:bg-white/20 transition-all font-semibold">
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
