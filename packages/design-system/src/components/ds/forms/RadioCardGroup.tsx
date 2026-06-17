import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RadioCardOption<V extends string = string> {
  value: V;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
}

export interface RadioCardGroupProps<V extends string = string> {
  name?: string;
  options: RadioCardOption<V>[];
  value?: V;
  onChange?: (value: V) => void;
  /** Layout: grid columns at the sm breakpoint. Defaults to 1. */
  columns?: 1 | 2 | 3;
  className?: string;
}

const colsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
} as const;

/**
 * RadioCardGroup — selectable card group acting as a radio set. Each option
 * renders as a themed card with icon, title, description, and a check
 * indicator when active. Keyboard-accessible via native radio inputs.
 */
export function RadioCardGroup<V extends string = string>({
  name,
  options,
  value,
  onChange,
  columns = 1,
  className,
}: RadioCardGroupProps<V>) {
  const groupName = React.useId();
  return (
    <div role="radiogroup" className={cn('grid gap-3', colsMap[columns], className)}>
      {options.map((opt) => {
        const isActive = value === opt.value;
        const Icon = opt.icon;
        return (
          <label
            key={opt.value}
            className={cn(
              'relative flex gap-3 rounded-xl border bg-card p-3 cursor-pointer transition-all',
              'hover:border-primary/40',
              isActive && 'border-primary ring-2 ring-primary/15 bg-primary/5',
              opt.disabled && 'opacity-50 cursor-not-allowed hover:border-border',
            )}
          >
            <input
              type="radio"
              name={name ?? groupName}
              value={opt.value}
              checked={isActive}
              disabled={opt.disabled}
              onChange={() => onChange?.(opt.value)}
              className="sr-only"
            />
            {Icon && (
              <div
                className={cn(
                  'h-9 w-9 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                  isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
            )}
            <div className="flex-1 min-w-0 pr-6">
              <p className="text-sm font-bold text-foreground leading-tight">{opt.title}</p>
              {opt.description && (
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{opt.description}</p>
              )}
            </div>
            <span
              className={cn(
                'absolute top-3 right-3 h-4 w-4 rounded-full border flex items-center justify-center transition-all',
                isActive ? 'bg-primary border-primary text-primary-foreground' : 'border-border bg-background',
              )}
            >
              {isActive && <Check className="h-2.5 w-2.5" />}
            </span>
          </label>
        );
      })}
    </div>
  );
}

export default RadioCardGroup;