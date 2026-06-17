import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** EmptyState — centered icon + title + description + optional CTA. */
export function EmptyState({ icon: Icon, title, description, actionLabel, onAction, className }: EmptyStateProps) {
  return (
    <div className={'flex flex-col items-center text-center py-10 px-6 ' + (className ?? '')}>
      {Icon && (
        <div className="h-14 w-14 mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      )}
      <h3 className="text-base font-bold tracking-tight">{title}</h3>
      {description && <p className="text-xs text-muted-foreground mt-1.5 max-w-sm">{description}</p>}
      {actionLabel && onAction && (
        <Button size="sm" className="mt-4 h-8" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}