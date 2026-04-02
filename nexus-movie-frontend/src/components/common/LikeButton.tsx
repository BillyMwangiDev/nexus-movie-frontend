import { useState } from 'react';
import { Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LikeButtonProps {
  isLiked?: boolean;
  onLike?: (liked: boolean) => void;
  className?: string;
}

export function LikeButton({ isLiked: initialLiked = false, onLike, className = "" }: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [isExploding, setIsExploding] = useState(false);

  const handleClick = () => {
    const nextState = !isLiked;
    setIsLiked(nextState);
    if (nextState) {
      setIsExploding(true);
      setTimeout(() => setIsExploding(false), 1000);
    }
    onLike?.(nextState);
  };

  return (
    <div className={`relative ${className}`}>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        className={`p-3 rounded-full border transition-all ${isLiked
            ? "bg-rose-500/20 border-rose-500 text-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]"
            : "bg-white/5 border-white/10 text-zinc-400 hover:text-white"
          }`}
      >
        <Heart
          size={24}
          fill={isLiked ? "currentColor" : "none"}
          className={isLiked ? "animate-pulse" : ""}
        />
      </motion.button>

      {/* Particle Explosion Effect */}
      <AnimatePresence>
        {isExploding && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: (Math.cos((i * 45) * Math.PI / 180) * 40),
                  y: (Math.sin((i * 45) * Math.PI / 180) * 40),
                  opacity: 0,
                  scale: 0.5
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute w-2 h-2 bg-rose-500 rounded-full"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
