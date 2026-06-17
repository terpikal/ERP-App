import * as React from 'react';
import { cn } from '@/lib/utils';

type TimelineTone = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface TimelineItem {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned meta (e.g. timestamp). */
  meta?: React.ReactNode;
  /** Optional icon for the marker. */
  icon?: React.ComponentType<{ className?: string }>;
  /** Visual tone of the marker. Defaults to 'primary'. */
  tone?: TimelineTone;
}

export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  items: TimelineItem[];
}

const toneMap: Record<TimelineTone, { dot: string; ring: string }> = {
  primary: { dot: 'bg-primary text-primary-foreground', ring: 'ring-primary/15' },
  success: { dot: 'bg-emerald-500 text-white', ring: 'ring-emerald-500/15' },
  warning: { dot: 'bg-amber-500 text-white', ring: 'ring-amber-500/15' },
  danger:  { dot: 'bg-destructive text-destructive-foreground', ring: 'ring-destructive/15' },
  info:    { dot: 'bg-sky-500 text-white', ring: 'ring-sky-500/15' },
  neutral: { dot: 'bg-muted-foreground text-background', ring: 'ring-muted-foreground/10' },
};

/**
 * Timeline — vertical activity feed with tone-colored markers, titles,
 * descriptions, and optional right-aligned meta (timestamps, badges).
 */
export function Timeline({ items, className, ...props }: TimelineProps) {
  return (
    <ol className={cn('relative', className)} {...props}>
      {items.map((it, i) => {
        const isLast = i === items.length - 1;
        const tone = toneMap[it.tone ?? 'primary'];
        const Icon = it.icon;
        return (
          <li key={i} className="relative flex gap-3 pb-5 last:pb-0">
            {/* marker + line */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'h-7 w-7 rounded-full flex items-center justify-center ring-4 shrink-0',
                  tone.dot,
                  tone.ring,
                )}
              >
                {Icon ? <Icon className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current opacity-90" />}
              </div>
              {!isLast && <div className="w-px flex-1 bg-border mt-1" />}
            </div>

            {/* content */}
            <div className="flex-1 min-w-0 pt-0.5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold text-foreground leading-tight">{it.title}</p>
                {it.meta && (
                  <span className="text-[11px] text-muted-foreground font-medium whitespace-nowrap shrink-0">
                    {it.meta}
                  </span>
                )}
              </div>
              {it.description && (
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{it.description}</div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default Timeline;