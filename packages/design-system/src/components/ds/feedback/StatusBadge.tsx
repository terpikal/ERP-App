import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type StatusTone =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'primary';

const toneMap: Record<StatusTone, string> = {
  success: 'bg-emerald-500/10 text-emerald-600 border-0',
  warning: 'bg-amber-500/10 text-amber-600 border-0',
  danger: 'bg-destructive/10 text-destructive border-0',
  info: 'bg-sky-500/10 text-sky-600 border-0',
  neutral: 'bg-muted text-muted-foreground border-0',
  primary: 'bg-primary/10 text-primary border-0',
};

export interface StatusBadgeProps {
  tone?: StatusTone;
  /** Show a leading colored dot */
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * StatusBadge — badge dengan tone semantik (success/warning/danger/info/neutral/primary).
 * Standarisasi semua label status di tabel & detail page.
 */
export function StatusBadge({
  tone = 'neutral',
  dot = false,
  children,
  className,
}: StatusBadgeProps) {
  return (
    <Badge className={cn('font-semibold gap-1.5', toneMap[tone], className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </Badge>
  );
}

export default StatusBadge;