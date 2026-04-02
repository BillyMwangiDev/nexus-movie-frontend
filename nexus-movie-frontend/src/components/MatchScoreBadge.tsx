import { motion } from 'framer-motion';

interface MatchScoreBadgeProps {
  score: number;
  size?: number;
}

export function MatchScoreBadge({ score, size = 48 }: MatchScoreBadgeProps) {
  const radius = size * 0.4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color = score >= 80 ? '#22C55E' : score >= 50 ? '#EAB308' : '#EF4444';
  const shadow = score >= 80 ? 'rgba(34, 197, 94, 0.4)' : score >= 50 ? 'rgba(234, 179, 8, 0.4)' : 'rgba(239, 68, 68, 0.4)';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Background Circle */}
      <svg className="absolute transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="4"
          fill="transparent"
        />
        {/* Progress Circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="4"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${shadow})` }}
        />
      </svg>
      {/* Score Text */}
      <span className="text-[10px] font-black text-white">{score}%</span>
    </div>
  );
}
