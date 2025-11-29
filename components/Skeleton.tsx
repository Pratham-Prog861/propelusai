import React from 'react';

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className, style }) => {
  return (
    <div 
      className={`relative overflow-hidden bg-gray-100 rounded-md ${className}`}
      style={style}
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    </div>
  );
};

export const TextSkeleton: React.FC = () => (
  <div className="space-y-4 w-full animate-fade-in-up">
    {/* Avatar/Header simulation */}
    <div className="flex items-center gap-3 mb-4">
      <Skeleton className="h-8 w-8 rounded-full" />
      <div className="space-y-1.5 flex-1">
        <Skeleton className="h-3 w-1/4" />
        <Skeleton className="h-2 w-1/6" />
      </div>
    </div>
    
    {/* Body text simulation */}
    <div className="space-y-2.5">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[98%]" />
        <Skeleton className="h-4 w-[92%]" />
        <Skeleton className="h-4 w-[96%]" />
        <Skeleton className="h-4 w-3/4" />
    </div>

    {/* Action simulation */}
    <div className="pt-4 flex gap-3">
        <Skeleton className="h-8 w-24 rounded-lg" />
        <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
  </div>
);

export const CardSkeleton: React.FC = () => (
  <div className="p-8 border border-gray-100 rounded-xl bg-white shadow-sm h-full flex flex-col">
    <Skeleton className="h-12 w-12 rounded-lg mb-6" />
    <Skeleton className="h-6 w-3/4 mb-4" />
    <div className="space-y-2 mb-6">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-full" />
    </div>
    <div className="mt-auto">
        <Skeleton className="h-4 w-24" />
    </div>
  </div>
);
