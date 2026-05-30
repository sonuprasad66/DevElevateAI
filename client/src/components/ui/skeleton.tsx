export const Skeleton = ({ className = "h-8 w-full" }: { className?: string }) => (
  <div className={`animate-pulse rounded-lg bg-slate-700/50 ${className}`} />
);
