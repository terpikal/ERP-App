import * as React from 'react';
import { cn } from '@/lib/utils';

type ProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'info';
type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressBarSegment {
  value: number;
  tone?: ProgressTone;
  label?: string;
}

export interface ProgressBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Current value (when used as a single bar). */
  value?: number;
  /** Maximum value. Defaults to 100. */
  max?: number;
  /** Visual tone for single-bar mode. Defaults to 'primary'. */
  tone?: ProgressTone;
  /** Track height. Defaults to 'md'. */
  size?: ProgressSize;
  /** Optional top label. */
  label?: React.ReactNode;
  /** Show percentage on the right side of the label row. */
  showValue?: boolean;
  /** Render a multi-segment (stacked) bar instead of single. */
  segments?: ProgressBarSegment[];
  /** Animate a striped indeterminate bar (ignores value/segments). */
  indeterminate?: boolean;
}

const sizeMap: Record<ProgressSize, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
};

const toneMap: Record<ProgressTone, string> = {
  primary: 'bg-primary',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger:  'bg-destructive',
  info:    'bg-sky-500',
};

/**
 * ProgressBar — themed progress bar with optional label, value, tones,
 * multi-segment stacking, and an indeterminate striped state.
 */
export function ProgressBar({
  value = 0,
  max = 100,
  tone = 'primary',
  size = 'md',
  label,
  showValue,
  segments,
  indeterminate,
  className,
  ...props
}: ProgressBarProps) {
  const total = segments?.reduce((s, seg) => s + seg.value, 0) ?? value;
  const pct = Math.max(0, Math.min(100, (total / max) * 100));

  return (
    <div className={cn('w-full', className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs font-semibold text-foreground">{label}</span>}
          {showValue && !indeterminate && (
            <span className="text-[11px] font-bold text-muted-foreground tabular-nums">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : total}
        className={cn('w-full rounded-full bg-muted overflow-hidden flex', sizeMap[size])}
      >
        {indeterminate ? (
          <div
            className={cn(
              'h-full w-1/3 rounded-full animate-[progress-indeterminate_1.4s_ease-in-out_infinite]',
              toneMap[tone],
            )}
            style={{
              animationName: 'ds-progress-indeterminate',
            }}
          />
        ) : segments ? (
          segments.map((seg, i) => (
            <div
              key={i}
              title={seg.label}
              className={cn('h-full first:rounded-l-full last:rounded-r-full', toneMap[seg.tone ?? 'primary'])}
              style={{ width: `${(seg.value / max) * 100}%` }}
            />
          ))
        ) : (
          <div
            className={cn('h-full rounded-full transition-[width] duration-500 ease-out', toneMap[tone])}
            style={{ width: `${pct}%` }}
          />
        )}
      </div>
      <style>{`
        @keyframes ds-progress-indeterminate {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
}

export default ProgressBar;