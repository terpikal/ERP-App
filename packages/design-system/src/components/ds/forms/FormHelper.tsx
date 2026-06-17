import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  CircleCheck,
  CircleAlert,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react';

export type FormHelperState = 'error' | 'success' | 'warning';

export interface FormHelperProps {
  /** Visual state of the helper. */
  state: FormHelperState;
  /** Message text shown below the input. */
  message: string;
  /** Optional icon override. Defaults to state icon. */
  icon?: LucideIcon;
  /** Additional classes for the wrapper. */
  className?: string;
  /** When true, only the message text is rendered (no icon / color). Useful for plain hints. */
  plain?: boolean;
}

const stateMeta: Record<
  FormHelperState,
  { icon: LucideIcon; text: string; bg: string; border: string }
> = {
  error: {
    icon: CircleAlert,
    text: 'text-destructive',
    bg: 'bg-destructive/10',
    border: 'border-destructive/30',
  },
  success: {
    icon: CircleCheck,
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
  },
  warning: {
    icon: AlertTriangle,
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
  },
};

/**
 * FormHelper — small validation helper rendered below form inputs.
 * Shows colored icon + message for error, success, or warning states.
 */
export const FormHelper = React.forwardRef<HTMLDivElement, FormHelperProps>(
  ({ state, message, icon, className, plain }, ref) => {
    if (plain) {
      return (
        <p ref={ref} className={cn('text-xs text-muted-foreground mt-1.5', className)}>
          {message}
        </p>
      );
    }

    const meta = stateMeta[state];
    const Icon = icon ?? meta.icon;

    return (
      <div
        ref={ref}
        className={cn(
          'mt-1.5 flex items-start gap-1.5 rounded-md border px-2.5 py-1.5 text-xs',
          meta.bg,
          meta.border,
          meta.text,
          className,
        )}
      >
        <Icon className="h-3.5 w-3.5 mt-0.5 shrink-0" />
        <span className="leading-relaxed">{message}</span>
      </div>
    );
  },
);
FormHelper.displayName = 'FormHelper';

export default FormHelper;
