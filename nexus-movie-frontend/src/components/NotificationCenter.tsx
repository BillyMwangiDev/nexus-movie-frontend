import { Bell, Sparkles, X, ChevronRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { MovieService } from '../services/movie.service';
import { NavLink } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: recommendations } = useQuery({
    queryKey: ['notifications-recommendations'],
    queryFn: () => MovieService.getRecommendations(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const notifications = [
    ...(recommendations?.slice(0, 2).map(movie => ({
      id: `rec-${movie.id}`,
      type: 'recommendation',
      title: 'New AI Pick',
      message: `We found a 98% match for you: ${movie.title}`,
      time: 'Just now',
      icon: <Sparkles size={16} className="text-nexus-green" />,
      link: `/movies/${movie.id}`
    })) || []),
    {
      id: 'system-1',
      type: 'system',
      title: 'PWA Ready',
      message: 'Nexus is ready to be installed for a native experience.',
      time: '2h ago',
      icon: <Info size={16} className="text-blue-400" />,
      link: '/settings'
    }
  ];

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white hover:text-zinc-300 transition-colors relative p-1"
      >
        <Bell size={22} strokeWidth={2.5} />
        {notifications.length > 0 && (
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-nexus-green rounded-full border-2 border-[#0D0D0F]" />
        )}
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="absolute right-0 mt-4 w-80 md:w-96 glass-dark border border-white/10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden z-[110]"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div>
                <h3 className="text-lg font-black text-white">Activity</h3>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Local Intelligence</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="max-h-[400px] overflow-y-auto scrollbar-hide py-2">
              {notifications.length > 0 ? (
                notifications.map((notif) => (
                  <NavLink
                    key={notif.id}
                    to={notif.link}
                    onClick={() => setIsOpen(false)}
                    className="flex items-start gap-4 p-4 mx-2 rounded-2xl hover:bg-white/5 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      {notif.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-black text-white">{notif.title}</span>
                        <span className="text-[9px] font-bold text-zinc-600">{notif.time}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed truncate">{notif.message}</p>
                    </div>
                    <ChevronRight size={14} className="text-zinc-700 mt-3 group-hover:text-nexus-green transition-colors" />
                  </NavLink>
                ))
              ) : (
                <div className="py-12 flex flex-col items-center justify-center opacity-40">
                  <Bell size={40} className="mb-4 text-zinc-500" />
                  <p className="text-sm font-bold text-zinc-500">All caught up</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-white/[0.01] text-center">
              <button className="text-[10px] font-black uppercase tracking-[0.2em] text-nexus-green hover:text-white transition-colors">
                Mark all as read
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
