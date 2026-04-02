


interface MatchScoreProps {
  score: number;
  size?: number;
}

export function MatchScore({ score, size = 40 }: MatchScoreProps) {
  // Determine color based on score (Netflix-like logic)
  // Low (<50): Red, Mid (50-79): Yellow/Orange, High (80+): Green
  let color = '#EF4444'; // Red
  if (score >= 80) color = '#22C55E'; // Green
  else if (score >= 50) color = '#EAB308'; // Yellow

  const safeScore = isNaN(score) ? 0 : score;
  const radius = (size / 2) - 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center font-bold"
      style={{ width: size, height: size, color }}
    >
      <svg className="transform -rotate-90 w-full h-full">
        {/* Background Circle */}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="3"
          strokeOpacity="0.2"
        />
        {/* Progress Circle (Glowing) */}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out drop-shadow-[0_0_4px_currentColor]"
        />
      </svg>
      {/* Score Text */}
      <span className="absolute text-[10px] sm:text-xs">
        {score}<span className="text-[8px]">%</span>
      </span>
    </div>
  );
}
