import { Skeleton } from './common/Skeleton';

interface SkeletonRailProps {
  count?: number;
}

export function SkeletonRail({ count = 6 }: SkeletonRailProps) {
  return (
    <div className="space-y-4 mb-12 px-8 lg:px-16">
      <Skeleton className="w-48 h-8 mb-4" />
      <div className="flex gap-4 overflow-hidden">
        {[...Array(count)].map((_, j) => (
          <Skeleton key={j} className="w-[200px] aspect-[2/3] flex-shrink-0" />
        ))}
      </div>
    </div>
  );
}
