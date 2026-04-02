export function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[200px] animate-pulse">
      <div className="relative aspect-[2/3] bg-zinc-800 rounded-xl border border-white/5 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 space-y-3">
          <div className="h-6 w-12 bg-zinc-700 rounded-lg" />
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-4 h-4 rounded-full bg-zinc-700" />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 h-4 w-3/4 bg-zinc-800 rounded-lg" />
    </div>
  );
}

export function SkeletonRail({ count = 6 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden py-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
