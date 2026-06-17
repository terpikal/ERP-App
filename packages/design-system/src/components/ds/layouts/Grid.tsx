import * as React from 'react';
import { cn } from '@/lib/utils';

type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12;
type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Base column count (mobile). Defaults to 1. */
  cols?: GridCols;
  /** Column count at the sm breakpoint (≥640px). */
  smCols?: GridCols;
  /** Column count at the md breakpoint (≥768px). */
  mdCols?: GridCols;
  /** Column count at the lg breakpoint (≥1024px). */
  lgCols?: GridCols;
  /** Column count at the xl breakpoint (≥1280px). */
  xlCols?: GridCols;
  /** Gap between items. Defaults to 'md'. */
  gap?: GridGap;
}

const baseColMap: Record<GridCols, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
};

const smColMap: Record<GridCols, string> = {
  1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4', 5: 'sm:grid-cols-5', 6: 'sm:grid-cols-6', 12: 'sm:grid-cols-12',
};
const mdColMap: Record<GridCols, string> = {
  1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3',
  4: 'md:grid-cols-4', 5: 'md:grid-cols-5', 6: 'md:grid-cols-6', 12: 'md:grid-cols-12',
};
const lgColMap: Record<GridCols, string> = {
  1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 12: 'lg:grid-cols-12',
};
const xlColMap: Record<GridCols, string> = {
  1: 'xl:grid-cols-1', 2: 'xl:grid-cols-2', 3: 'xl:grid-cols-3',
  4: 'xl:grid-cols-4', 5: 'xl:grid-cols-5', 6: 'xl:grid-cols-6', 12: 'xl:grid-cols-12',
};

const gapMap: Record<GridGap, string> = {
  none: 'gap-0',
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

/**
 * Grid — responsive CSS grid wrapper with breakpoint-based column counts.
 *
 * Usage:
 *   <Grid cols={1} smCols={2} lgCols={4} gap="md">
 *     <Card /> <Card /> <Card /> <Card />
 *   </Grid>
 */
export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ children, className, cols = 1, smCols, mdCols, lgCols, xlCols, gap = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'grid',
          baseColMap[cols],
          smCols && smColMap[smCols],
          mdCols && mdColMap[mdCols],
          lgCols && lgColMap[lgCols],
          xlCols && xlColMap[xlCols],
          gapMap[gap],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Grid.displayName = 'Grid';

export default Grid;