import * as React from 'react';
import { cn } from '@/lib/utils';

type DLLayout = 'inline' | 'stacked';
type DLDensity = 'compact' | 'normal' | 'relaxed';

export interface DescriptionItem {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Optional leading icon for the label. */
  icon?: React.ComponentType<{ className?: string }>;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: DescriptionItem[];
  /** 'inline' = label/value side by side; 'stacked' = label above value. */
  layout?: DLLayout;
  density?: DLDensity;
  /** Render dividers between rows. Defaults to true for inline. */
  divided?: boolean;
  /** Column count for stacked layout (grid). Defaults to 1. */
  columns?: 1 | 2 | 3;
}

const densityMap: Record<DLDensity, string> = {
  compact: 'py-1.5',
  normal:  'py-2.5',
  relaxed: 'py-3.5',
};

const colsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
} as const;

/**
 * DescriptionList — themed key/value list for detail pages.
 * Supports inline or stacked layouts, density, dividers, and multi-column grids.
 */
export function DescriptionList({
  items,
  layout = 'inline',
  density = 'normal',
  divided,
  columns = 1,
  className,
  ...props
}: DescriptionListProps) {
  const showDivider = divided ?? layout === 'inline';

  if (layout === 'stacked') {
    return (
      <dl className={cn('grid gap-x-6 gap-y-4', colsMap[columns], className)} {...props}>
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <div key={i} className="min-w-0">
              <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {Icon && <Icon className="h-3 w-3" />}
                {it.label}
              </dt>
              <dd className="text-sm font-semibold text-foreground mt-1 break-words">{it.value}</dd>
            </div>
          );
        })}
      </dl>
    );
  }

  return (
    <dl className={cn('w-full', className)} {...props}>
      {items.map((it, i) => {
        const Icon = it.icon;
        const isLast = i === items.length - 1;
        return (
          <div
            key={i}
            className={cn(
              'flex items-start gap-4',
              densityMap[density],
              showDivider && !isLast && 'border-b border-border',
            )}
          >
            <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground min-w-[140px] shrink-0">
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {it.label}
            </dt>
            <dd className="flex-1 min-w-0 text-sm font-semibold text-foreground text-right sm:text-left break-words">
              {it.value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export default DescriptionList;