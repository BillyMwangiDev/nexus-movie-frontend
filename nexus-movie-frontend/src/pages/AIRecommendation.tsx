import { Sparkles, Brain, TrendingUp } from 'lucide-react';
import { MovieRail } from '../components/MovieRail';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/api.client';
import { SkeletonRail } from '../components/SkeletonLoaders';

export function AIRecommendations() {
  const { data: recommendations, isLoading } = useQuery({
    queryKey: ['ai-recommendations'],
    queryFn: async () => {
      const { data } = await apiClient.get('/movies/recommendations/');
      return data.results || data;
    }
  });

  const aiPicks = recommendations || [];
  const hiddenGems = (recommendations || []).slice().reverse();


  return (
    <div className="max-w-[1440px] mx-auto px-8 pt-32 pb-16">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-nexus-green to-emerald-600 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.3)]">
            <Sparkles size={32} className="text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-5xl font-black text-white tracking-tighter">AI Picks</h1>
            <p className="text-zinc-500 font-medium mt-1">Hyper-personalized suggestions based on your taste profile.</p>
          </div>
        </div>

        {/* Accuracy Badge */}
        <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <TrendingUp size={20} className="text-nexus-green" />
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Prediction Accuracy</p>
              <p className="text-2xl font-black text-white">94.3%</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* Left Column: Recommendations */}
        <div className="lg:col-span-3 space-y-16">
          {isLoading ? (
            <SkeletonRail count={6} />
          ) : (
            <>
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionLabel icon={<Sparkles size={14} />} label="The Perfect Match" />
                <MovieRail title="Engineered for You" movies={aiPicks} />
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <SectionLabel icon={<Brain size={14} />} label="Niche Interest" />
                <MovieRail title="Deep Cuts & Hidden Gems" movies={hiddenGems} />
              </motion.section>
            </>
          )}
        </div>

        {/* Right Column: AI Insights Sidebar */}
        <div className="space-y-6">
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
            <h3 className="text-white font-bold flex items-center gap-2 mb-4">
              <Brain size={18} className="text-nexus-green" />
              How we chose these
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Our model identified a strong correlation between your love for <span className="text-white font-medium">Cyberpunk aesthetics</span> and <span className="text-white font-medium">Non-linear narratives</span>.
            </p>
            <div className="mt-6 pt-6 border-t border-white/5 space-y-4">
              <InsightRow label="Genre Affinity" value="High" />
              <InsightRow label="Director Match" value="88%" />
              <InsightRow label="Pacing Pref." value="Fast" />
            </div>
          </div>

          {/* Feedback Card */}
          <div className="bg-nexus-green/10 border border-nexus-green/20 rounded-3xl p-6">
            <h4 className="text-nexus-green font-bold text-sm mb-2">Refine these picks?</h4>
            <p className="text-xs text-nexus-green/70 mb-4">Rate 5 more movies to improve accuracy by up to 4%.</p>
            <button className="w-full bg-nexus-green text-black font-bold py-2 rounded-xl text-xs hover:scale-105 transition-transform">
              Rate Movies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components for cleaner JSX
function SectionLabel({ icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="text-nexus-green">{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus-green">{label}</span>
    </div>
  );
}

function InsightRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-zinc-500">{label}</span>
      <span className="text-xs font-bold text-zinc-200">{value}</span>
    </div>
  );
}