import * as React from 'react';
import { cn } from '@/lib/utils';

type StackDirection = 'row' | 'col';
type StackGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Flex direction. 'col' = vertical (default), 'row' = horizontal. */
  direction?: StackDirection;
  /** Gap between children. Defaults to 'md'. */
  gap?: StackGap;
  /** Cross-axis alignment. */
  align?: StackAlign;
  /** Main-axis distribution. */
  justify?: StackJustify;
  /** Allow wrapping (row only). */
  wrap?: boolean;
  /** Render as inline-flex instead of flex. */
  inline?: boolean;
}

const gapMap: Record<StackGap, string> = {
  none: 'gap-0',
  xs: 'gap-1.5',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

const alignMap: Record<StackAlign, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
};

const justifyMap: Record<StackJustify, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};

/**
 * Stack — flexbox wrapper for consistent spacing between children.
 *
 * Usage:
 *   <Stack gap="sm">                   // vertical stack
 *     <Item /> <Item />
 *   </Stack>
 *
 *   <Stack direction="row" gap="md" align="center" justify="between">
 *     <Title /> <Actions />
 *   </Stack>
 */
export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  (
    {
      children,
      className,
      direction = 'col',
      gap = 'md',
      align,
      justify,
      wrap = false,
      inline = false,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          inline ? 'inline-flex' : 'flex',
          direction === 'row' ? 'flex-row' : 'flex-col',
          gapMap[gap],
          align && alignMap[align],
          justify && justifyMap[justify],
          wrap && 'flex-wrap',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Stack.displayName = 'Stack';

export default Stack;