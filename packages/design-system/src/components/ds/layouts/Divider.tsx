import * as React from 'react';
import { cn } from '@/lib/utils';

type DividerOrientation = 'horizontal' | 'vertical';
type DividerVariant = 'solid' | 'dashed' | 'dotted';
type DividerSpacing = 'none' | 'sm' | 'md' | 'lg';
type DividerLabelAlign = 'start' | 'center' | 'end';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Direction of the divider. Defaults to 'horizontal'. */
  orientation?: DividerOrientation;
  /** Border style. Defaults to 'solid'. */
  variant?: DividerVariant;
  /** Vertical (or horizontal for vertical orientation) spacing around the divider. */
  spacing?: DividerSpacing;
  /** Optional label rendered inline with the divider (horizontal only). */
  label?: React.ReactNode;
  /** Label position. Defaults to 'center'. */
  labelAlign?: DividerLabelAlign;
}

const variantMap: Record<DividerVariant, string> = {
  solid: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
};

const hSpacing: Record<DividerSpacing, string> = {
  none: 'my-0',
  sm: 'my-2',
  md: 'my-4',
  lg: 'my-8',
};

const vSpacing: Record<DividerSpacing, string> = {
  none: 'mx-0',
  sm: 'mx-2',
  md: 'mx-4',
  lg: 'mx-8',
};

const labelAlignMap: Record<DividerLabelAlign, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

/**
 * Divider — themed horizontal or vertical separator with optional label.
 *
 * Usage:
 *   <Divider />
 *   <Divider variant="dashed" spacing="lg" />
 *   <Divider label="OR" />
 *   <Divider orientation="vertical" spacing="sm" />
 */
export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      className,
      orientation = 'horizontal',
      variant = 'solid',
      spacing = 'md',
      label,
      labelAlign = 'center',
      ...props
    },
    ref,
  ) => {
    if (orientation === 'vertical') {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="vertical"
          className={cn(
            'self-stretch border-l border-border',
            variantMap[variant],
            vSpacing[spacing],
            className,
          )}
          {...props}
        />
      );
    }

    if (label) {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="horizontal"
          className={cn('flex items-center gap-3 w-full', hSpacing[spacing], labelAlignMap[labelAlign], className)}
          {...props}
        >
          {labelAlign !== 'start' && (
            <span className={cn('flex-1 border-t border-border', variantMap[variant])} />
          )}
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
            {label}
          </span>
          {labelAlign !== 'end' && (
            <span className={cn('flex-1 border-t border-border', variantMap[variant])} />
          )}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="horizontal"
        className={cn('w-full border-t border-border', variantMap[variant], hSpacing[spacing], className)}
        {...props}
      />
    );
  },
);

Divider.displayName = 'Divider';

export default Divider;