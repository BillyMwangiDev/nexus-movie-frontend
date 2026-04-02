import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface GenrePoint {
  genre: string;
  value: number;
}

interface StatsWidgetProps {
  data?: GenrePoint[];
  totalWatched?: number;
  influencePoints?: number;
}

export function StatsWidget({ 
  data = defaultGenreData, 
  totalWatched = 342, 
  influencePoints = 8742 
}: StatsWidgetProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      
      {/* Panel 1: Genre Affinity (Radar Chart) */}
      <div className="md:col-span-2 bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white tracking-tight">Genre Affinity</h3>
          <span className="text-xs font-bold text-nexus-green uppercase tracking-widest bg-nexus-green/10 px-3 py-1 rounded-full">
            AI Analysis
          </span>
        </div>
        
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="rgba(255,255,255,0.05)" />
              <PolarAngleAxis 
                dataKey="genre" 
                tick={{ fill: '#71717A', fontSize: 11, fontWeight: 600 }}
              />
              <Radar
                name="Affinity"
                dataKey="value"
                stroke="#22C55E"
                fill="#22C55E"
                fillOpacity={0.25}
                strokeWidth={3}
                animationBegin={300}
                animationDuration={1200}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right Column: Mini Stats */}
      <div className="flex flex-col gap-6">
        {/* Panel 2: Movies Watched */}
        <div className="flex-1 bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center group hover:bg-zinc-800/40 transition-all">
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Collection Size</p>
          <p className="text-6xl font-black text-white group-hover:scale-110 transition-transform duration-500">
            {totalWatched}
          </p>
          <p className="text-nexus-green text-sm font-semibold mt-3 bg-nexus-green/10 px-3 py-1 rounded-lg">
            +12 this week
          </p>
        </div>

        {/* Panel 3: Influence Status */}
        <div className="flex-1 bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col justify-center">
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">Influence Rank</p>
          <div className="flex items-baseline gap-2 mb-2">
            <p className="text-4xl font-black text-white">{influencePoints.toLocaleString()}</p>
            <p className="text-zinc-500 font-bold text-sm">PTS</p>
          </div>
          
          {/* Progress Bar */}
          <div className="relative w-full h-2.5 bg-white/5 rounded-full mt-4 overflow-hidden border border-white/5">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-nexus-green to-emerald-400 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.4)]"
              style={{ width: '74%' }}
            />
          </div>
          <div className="flex justify-between mt-3">
            <span className="text-[10px] font-black text-zinc-400 uppercase">Level 7</span>
            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-tighter">2,258 PTS to Level 8</span>
          </div>
        </div>
      </div>

    </div>
  );
}

const defaultGenreData = [
  { genre: 'Action', value: 85 },
  { genre: 'Drama', value: 70 },
  { genre: 'Sci-Fi', value: 95 },
  { genre: 'Comedy', value: 60 },
  { genre: 'Horror', value: 45 },
  { genre: 'Romance', value: 55 },
];