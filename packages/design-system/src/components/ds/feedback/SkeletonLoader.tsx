import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

type SkeletonPreset = 'text' | 'paragraph' | 'avatar' | 'card' | 'list' | 'table' | 'stat';

export interface SkeletonLoaderProps {
  /** Preset shape to render. */
  preset: SkeletonPreset;
  /** Number of rows/items for repeated presets (paragraph, list, table). Defaults to 3. */
  count?: number;
  className?: string;
}

/**
 * SkeletonLoader — common skeleton compositions for loading states.
 * Wraps the base shadcn `Skeleton` primitive with project presets.
 */
export function SkeletonLoader({ preset, count = 3, className }: SkeletonLoaderProps) {
  if (preset === 'text') {
    return <Skeleton className={cn('h-4 w-3/4', className)} />;
  }

  if (preset === 'paragraph') {
    return (
      <div className={cn('space-y-2', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <Skeleton key={i} className={cn('h-3', i === count - 1 ? 'w-2/3' : 'w-full')} />
        ))}
      </div>
    );
  }

  if (preset === 'avatar') {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>
    );
  }

  if (preset === 'card') {
    return (
      <div className={cn('rounded-xl border bg-card p-4 space-y-3', className)}>
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    );
  }

  if (preset === 'list') {
    return (
      <div className={cn('space-y-3', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3.5 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>
            <Skeleton className="h-6 w-16 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  if (preset === 'table') {
    return (
      <div className={cn('rounded-xl border overflow-hidden', className)}>
        <div className="grid grid-cols-4 gap-3 p-3 bg-muted/40 border-b">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-3.5 w-3/4" />
          ))}
        </div>
        {Array.from({ length: count }).map((_, r) => (
          <div key={r} className="grid grid-cols-4 gap-3 p-3 border-b last:border-b-0">
            {Array.from({ length: 4 }).map((_, c) => (
              <Skeleton key={c} className="h-4 w-full" />
            ))}
          </div>
        ))}
      </div>
    );
  }

  // stat
  return (
    <div className={cn('rounded-xl border bg-card p-4 space-y-2.5', className)}>
      <Skeleton className="h-3 w-1/3" />
      <Skeleton className="h-7 w-1/2" />
      <Skeleton className="h-2.5 w-2/3" />
    </div>
  );
}

export default SkeletonLoader;