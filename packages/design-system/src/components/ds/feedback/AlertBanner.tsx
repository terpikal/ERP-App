import * as React from 'react';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type AlertTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface AlertBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Visual tone of the banner. Defaults to 'info'. */
  tone?: AlertTone;
  /** Optional title shown above the description. */
  title?: React.ReactNode;
  /** Optional override icon. Defaults match the tone. */
  icon?: React.ComponentType<{ className?: string }>;
  /** Optional action slot rendered on the right side (e.g. a button). */
  action?: React.ReactNode;
  /** Show an X close button. Fires `onDismiss` when clicked. */
  dismissible?: boolean;
  onDismiss?: () => void;
}

const toneStyles: Record<AlertTone, { container: string; icon: string }> = {
  success: { container: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300', icon: 'text-emerald-600 dark:text-emerald-400' },
  warning: { container: 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300', icon: 'text-amber-600 dark:text-amber-400' },
  danger:  { container: 'bg-destructive/10 border-destructive/30 text-destructive', icon: 'text-destructive' },
  info:    { container: 'bg-primary/10 border-primary/30 text-primary', icon: 'text-primary' },
  neutral: { container: 'bg-muted border-border text-foreground', icon: 'text-muted-foreground' },
};

const toneIcons: Record<AlertTone, React.ComponentType<{ className?: string }>> = {
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
  info: Info,
  neutral: Info,
};

/**
 * AlertBanner — inline contextual banner with tone, icon, optional action and dismiss.
 */
export function AlertBanner({
  tone = 'info',
  title,
  icon,
  action,
  dismissible,
  onDismiss,
  className,
  children,
  ...props
}: AlertBannerProps) {
  const styles = toneStyles[tone];
  const Icon = icon ?? toneIcons[tone];

  return (
    <div
      role="alert"
      className={cn('flex items-start gap-3 rounded-xl border px-4 py-3', styles.container, className)}
      {...props}
    >
      <Icon className={cn('h-4 w-4 mt-0.5 shrink-0', styles.icon)} />
      <div className="flex-1 min-w-0">
        {title && <p className="text-sm font-bold leading-tight">{title}</p>}
        {children && <div className={cn('text-xs leading-relaxed', title && 'mt-1')}>{children}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
      {dismissible && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Tutup"
          className="shrink-0 -mr-1 -mt-1 h-6 w-6 rounded-md flex items-center justify-center hover:bg-foreground/5 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export default AlertBanner;