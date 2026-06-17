import * as React from 'react';
import { cn } from '@/lib/utils';

type NotificationTone = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface NotificationItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: React.ComponentType<{ className?: string }>;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned meta (e.g. timestamp). */
  meta?: React.ReactNode;
  /** Visual tone of the icon chip. Defaults to 'primary'. */
  tone?: NotificationTone;
  /** Show an "unread" dot. */
  unread?: boolean;
  /** Optional right-side actions slot. */
  actions?: React.ReactNode;
  onClick?: () => void;
}

const toneMap: Record<NotificationTone, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  danger:  'bg-destructive/10 text-destructive',
  info:    'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  neutral: 'bg-muted text-muted-foreground',
};

/**
 * NotificationItem — single row for notification, activity, or inbox lists.
 * Icon chip + title/description + optional meta and actions.
 */
export function NotificationItem({
  icon: Icon,
  title,
  description,
  meta,
  tone = 'primary',
  unread,
  actions,
  onClick,
  className,
  ...props
}: NotificationItemProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative flex gap-3 rounded-xl border bg-card p-3 transition-colors',
        onClick && 'cursor-pointer hover:bg-muted/40',
        unread && 'bg-primary/5 border-primary/20',
        className,
      )}
      {...props}
    >
      {Icon && (
        <div className={cn('h-9 w-9 rounded-xl flex items-center justify-center shrink-0', toneMap[tone])}>
          <Icon className="h-4 w-4" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-bold text-foreground leading-tight truncate">{title}</p>
          {meta && (
            <span className="text-[11px] text-muted-foreground font-medium whitespace-nowrap shrink-0">{meta}</span>
          )}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{description}</p>
        )}
        {actions && <div className="flex items-center gap-2 mt-2">{actions}</div>}
      </div>
      {unread && (
        <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
      )}
    </div>
  );
}

export default NotificationItem;