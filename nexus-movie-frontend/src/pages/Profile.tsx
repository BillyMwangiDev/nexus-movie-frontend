import { Camera, Settings, Award, Film, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/api.client';
import { UserService } from '../services/user.service';
import { useAuth } from '../context/AuthContext';

function RadarChart({ data }: { data: { genre: string; count: number }[] }) {
  if (!data?.length) return <div className="h-64 flex items-center justify-center text-zinc-600 font-bold uppercase tracking-widest text-xs">No Taste Data Yet</div>;

  const size = 300;
  const center = size / 2;
  const radius = center * 0.7;
  const points = data.length;

  const coordinates = data.map((d, i) => {
    const angle = (Math.PI * 2 * i) / points - Math.PI / 2;
    const value = Math.min(d.count / 10, 1); // Normalize to 1
    return {
      x: center + Math.cos(angle) * radius * value,
      y: center + Math.sin(angle) * radius * value,
      labelX: center + Math.cos(angle) * (radius + 25),
      labelY: center + Math.sin(angle) * (radius + 25),
      genre: d.genre
    };
  });

  const polygonPath = coordinates.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="relative w-full flex justify-center py-6">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Radar Circles */}
        {[0.2, 0.4, 0.6, 0.8, 1].map((r, i) => (
          <circle
            key={i}
            cx={center}
            cy={center}
            r={radius * r}
            fill="none"
            stroke="white"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        ))}

        {/* Radar Axes */}
        {coordinates.map((p, i) => (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={center + (p.labelX - center) * 0.8}
            y2={center + (p.labelY - center) * 0.8}
            stroke="white"
            strokeOpacity="0.05"
          />
        ))}

        {/* Data Shape */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.5, scale: 1 }}
          points={polygonPath}
          fill="url(#nexus-gradient)"
          stroke="#22C55E"
          strokeWidth="2"
        />

        {/* Labels */}
        {coordinates.map((p, i) => (
          <text
            key={i}
            x={p.labelX}
            y={p.labelY}
            fill="white"
            fontSize="9"
            fontWeight="900"
            textAnchor="middle"
            className="uppercase tracking-tighter opacity-40"
          >
            {p.genre}
          </text>
        ))}

        <defs>
          <linearGradient id="nexus-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22C55E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Profile() {
  const { user } = useAuth();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: UserService.getStats
  });

  const { data: history } = useQuery({
    queryKey: ['history'],
    queryFn: UserService.getHistory
  });

  // Achievement Logic based on real stats
  const achievementsList = [
    {
      id: 1,
      icon: '🏆',
      title: 'Top Reviewer',
      desc: 'Rate 10+ movies',
      unlocked: (stats?.movies_watched || 0) >= 10
    },
    {
      id: 2,
      icon: '🎬',
      title: 'Movie Buff',
      desc: 'Watch 5+ hours',
      unlocked: (stats?.total_watch_time || 0) >= 5
    },
    {
      id: 3,
      icon: '🍿',
      title: 'Binge Watcher',
      desc: 'Watch 24h+ in total',
      unlocked: (stats?.total_watch_time || 0) >= 24
    },
    {
      id: 4,
      icon: '✨',
      title: 'Cinephile',
      desc: 'First collection created',
      unlocked: true // Mock for now, or check playlists list
    }
  ];

  const recentActivityList = history?.results?.map((item: any) => ({
    movie: item.movie_title || 'Unknown Title',
    action: 'Watched',
    time: new Date(item.watched_at).toLocaleDateString()
  })) || (stats as any)?.recent_activity || [];

  const { data: playlists } = useQuery({
    queryKey: ['playlists'],
    queryFn: async () => {
      const response = await apiClient.get('/playlists/');
      return response.data.results || response.data;
    }
  });

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-nexus-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-16 min-h-screen bg-[#0D0D0F]">
      {/* Profile Header: Cinematic Style ... (lines 134-176) */}
      <div className="relative mb-16">
        <div className="h-64 rounded-[2rem] overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D0D0F]" />
          <img
            src={user?.cover_photo || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2000"}
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
            alt="Cover"
          />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-3xl bg-nexus-green flex items-center justify-center text-4xl text-black font-black border-[6px] border-[#0D0D0F] shadow-2xl overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} className="w-full h-full object-cover" alt="Avatar" />
                  ) : (
                    <span>{user?.username?.[0]?.toUpperCase() || 'U'}</span>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="absolute -bottom-2 -right-2 p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white shadow-xl"
                >
                  <Camera size={18} />
                </motion.button>
              </div>
              <div className="mb-2">
                <h1 className="text-4xl font-black text-white tracking-tighter">{user?.full_name || user?.username || 'Guest'}</h1>
                <p className="text-zinc-400 font-medium flex items-center gap-2">
                  <span className="text-nexus-green">@{user?.username}</span> • {user?.bio || 'Member'}
                </p>
              </div>
            </div>

            <button
              onClick={() => window.location.href = '/settings'}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all font-bold text-sm"
            >
              <Settings size={18} />
              Account Settings
            </button>
          </div>
        </div>
      </div>

      {/* Playlists Rail Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tighter">Your Collections</h2>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Curated Library</p>
          </div>
          <button onClick={() => window.location.href = '/playlists'} className="text-nexus-green font-black text-xs uppercase tracking-widest hover:text-white transition-colors">
            Manage All
          </button>
        </div>

        {playlists && playlists.length > 0 ? (
          <div className="flex gap-6 overflow-x-auto scrollbar-hide py-4 -mx-4 px-4">
            {playlists.map((pl: any) => (
              <motion.button
                key={pl.id}
                whileHover={{ y: -10 }}
                onClick={() => window.location.href = `/playlists/${pl.id}`}
                className="w-72 flex-shrink-0 group"
              >
                <div className="aspect-square bg-white/5 border border-white/10 rounded-[2rem] mb-4 overflow-hidden grid grid-cols-2 gap-1 p-1 group-hover:border-nexus-green/30 transition-colors shadow-2xl">
                  {pl.movies?.slice(0, 4).map((m: any, i: number) => (
                    <img key={i} src={m.poster_url || (m.poster_path ? `https://image.tmdb.org/t/p/w300${m.poster_path}` : '')} className="w-full h-full object-cover rounded-2xl" alt="" />
                  ))}
                  {(!pl.movies || pl.movies.length === 0) && (
                    <div className="col-span-2 w-full h-full flex items-center justify-center text-zinc-700 bg-white/0">
                      <Film size={40} />
                    </div>
                  )}
                </div>
                <div className="text-left">
                  <h3 className="text-white font-bold group-hover:text-nexus-green transition-colors">{pl.name}</h3>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-0.5">{pl.movie_count || pl.movies?.length || 0} Movies</p>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-white/5 border border-dashed border-white/10 rounded-[2rem]">
            <p className="text-zinc-500 font-bold">No collections found. Create your first one from any movie page!</p>
          </div>
        )}
      </div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Main Charts */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-nexus-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-white font-bold mb-4 relative z-10">Total Watch Time</h3>
              <p className="text-4xl font-black text-nexus-green relative z-10">{stats?.total_watch_time || 0} <span className="text-sm text-zinc-500 font-normal">hours</span></p>
            </div>
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-white font-bold mb-4 relative z-10">Movies Watched</h3>
              <p className="text-4xl font-black text-white relative z-10">{stats?.movies_watched || 0}</p>
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-black text-white">Taste DNA</h3>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">AI Behavioral Analysis</p>
              </div>
              <div className="p-3 bg-nexus-green/10 rounded-2xl">
                <Sparkles size={20} className="text-nexus-green" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="w-full md:w-1/2">
                <RadarChart data={stats?.favorite_genres || []} />
              </div>
              <div className="w-full md:w-1/2 space-y-5">
                {stats?.favorite_genres?.slice(0, 4).map((g: { genre: string; count: number }) => (
                  <div key={g.genre} className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                      <span className="text-white">{g.genre}</span>
                      <span className="text-nexus-green">{g.count}% Match</span>
                    </div>
                    <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(g.count, 100)}%` }}
                        className="h-full bg-nexus-green shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar: Achievements & Activity */}
        <div className="space-y-8">
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Award size={18} className="text-nexus-green" />
                Badges
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {achievementsList.map((a: any) => (
                <div
                  key={a.id}
                  className={`p-4 rounded-2xl flex flex-col items-center text-center transition-all ${a.unlocked ? 'bg-nexus-green/10 border border-nexus-green/20' : 'bg-zinc-800/40 border border-white/5 opacity-40 grayscale'}`}
                >
                  <span className="text-3xl mb-2">{a.icon}</span>
                  <p className="text-[10px] font-black text-white uppercase tracking-tighter mb-1">{a.title}</p>
                  <p className="text-[8px] text-zinc-500 font-bold leading-tight">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <Settings size={18} className="text-nexus-green" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {recentActivityList.length > 0 ? recentActivityList.map((activity: any, i: number) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex-shrink-0 flex items-center justify-center text-xs group-hover:bg-nexus-green group-hover:text-black transition-colors">
                    {i + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-bold truncate">{activity.movie}</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase">{activity.action} • {activity.time}</p>
                  </div>
                </div>
              )) : (
                <p className="text-zinc-500 text-sm italic">Nothing but stars here.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
