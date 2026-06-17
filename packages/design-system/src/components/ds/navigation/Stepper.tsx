import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StepperStep {
  title: React.ReactNode;
  description?: React.ReactNode;
}

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[];
  /** Index of the currently active step (0-based). Steps before this are marked complete. */
  current: number;
  /** Orientation. Defaults to 'horizontal'. */
  orientation?: 'horizontal' | 'vertical';
  /** Click handler — receives the step index (for navigable steppers). */
  onStepClick?: (index: number) => void;
}

type Status = 'complete' | 'current' | 'upcoming';

function statusOf(index: number, current: number): Status {
  if (index < current) return 'complete';
  if (index === current) return 'current';
  return 'upcoming';
}

const dotStyles: Record<Status, string> = {
  complete: 'bg-primary text-primary-foreground border-primary',
  current:  'bg-background text-primary border-primary ring-4 ring-primary/15',
  upcoming: 'bg-background text-muted-foreground border-border',
};

const titleStyles: Record<Status, string> = {
  complete: 'text-foreground',
  current:  'text-foreground',
  upcoming: 'text-muted-foreground',
};

/**
 * Stepper — themed multi-step progress indicator. Horizontal or vertical.
 */
export function Stepper({
  steps,
  current,
  orientation = 'horizontal',
  onStepClick,
  className,
  ...props
}: StepperProps) {
  const isVertical = orientation === 'vertical';

  return (
    <div
      className={cn(isVertical ? 'flex flex-col gap-1' : 'flex items-start w-full', className)}
      {...props}
    >
      {steps.map((step, i) => {
        const status = statusOf(i, current);
        const isLast = i === steps.length - 1;
        const Dot = (
          <div
            className={cn(
              'flex items-center justify-center h-8 w-8 rounded-full border-2 text-xs font-bold shrink-0 transition-all',
              dotStyles[status],
              onStepClick && 'cursor-pointer',
            )}
            onClick={() => onStepClick?.(i)}
          >
            {status === 'complete' ? <Check className="h-4 w-4" /> : i + 1}
          </div>
        );

        const Label = (
          <div className={cn(isVertical ? 'pb-4' : 'mt-2 text-center')}>
            <p className={cn('text-xs font-bold leading-tight', titleStyles[status])}>{step.title}</p>
            {step.description && (
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{step.description}</p>
            )}
          </div>
        );

        if (isVertical) {
          return (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                {Dot}
                {!isLast && (
                  <div className={cn('w-0.5 flex-1 my-1', status === 'complete' ? 'bg-primary' : 'bg-border')} />
                )}
              </div>
              {Label}
            </div>
          );
        }

        return (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center flex-1 min-w-0">
              {Dot}
              {Label}
            </div>
            {!isLast && (
              <div
                className={cn(
                  'h-0.5 flex-1 mt-4 mx-1 rounded-full',
                  i < current ? 'bg-primary' : 'bg-border',
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default Stepper;