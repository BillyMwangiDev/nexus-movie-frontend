import { Film, Home, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-6 text-center">
      {/* Visual Icon with Pulse Effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-nexus-green/20 blur-[50px] rounded-full animate-pulse" />
        <div className="relative w-32 h-32 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-xl">
          <Film size={64} className="text-zinc-500" />
          <AlertCircle size={24} className="absolute -top-2 -right-2 text-nexus-green shadow-lg" />
        </div>
      </motion.div>

      {/* 404 Text with Glitch Styling */}
      <h1 className="text-8xl font-black text-white tracking-tighter mb-2">
        404
      </h1>
      <h2 className="text-2xl font-bold text-white mb-4">Scene Not Found</h2>

      <p className="text-zinc-500 mb-10 max-w-sm leading-relaxed">
        It seems this page was cut in the final edit. Let's get you back to the main feature.
      </p>

      {/* Primary Action */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to="/"
          className="flex items-center gap-3 px-10 py-4 bg-nexus-green text-black font-black rounded-2xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)]"
        >
          <Home size={20} />
          Back to Premiere
        </Link>
      </motion.div>

      {/* Decorative "Lost Reels" Grid */}
      <div className="mt-20 flex gap-4 opacity-10">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="w-28 h-40 bg-gradient-to-b from-white to-transparent rounded-xl hidden md:block"
          />
        ))}
      </div>

      {/* Bottom Accent */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-nexus-green/5 to-transparent pointer-events-none" />
    </div>
  );
}