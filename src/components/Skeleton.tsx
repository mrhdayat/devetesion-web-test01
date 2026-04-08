'use client';

export const Skeleton = ({ className }: { className?: string }) => {
  return (
    <div className={`bg-surface animate-pulse ${className}`} />
  );
};

export const LookSkeleton = () => {
  return (
    <div className="aspect-[3/4] bg-surface flex flex-col justify-between p-4">
      <div className="w-1/4 h-2 bg-background/40" />
      <div className="w-8 h-2 bg-background/40 self-end" />
    </div>
  );
};
