import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type ActionButtonColor = 'primary' | 'emerald' | 'amber' | 'destructive';

const colorMap: Record<ActionButtonColor, string> = {
  primary: 'hover:text-primary hover:bg-primary/10 hover:border-primary/30',
  emerald: 'hover:text-emerald-600 hover:bg-emerald-500/10 hover:border-emerald-500/30',
  amber: 'hover:text-amber-600 hover:bg-amber-500/10 hover:border-amber-500/30',
  destructive: 'hover:text-destructive hover:bg-destructive/10 hover:border-destructive/30',
};

export interface ActionButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  color?: ActionButtonColor;
  className?: string;
  title?: string;
}

/** ActionButton — small icon button with semantic hover color. */
export function ActionButton({ icon, onClick, color = 'primary', className, title }: ActionButtonProps) {
  return (
    <Button
      size="icon"
      variant="outline"
      title={title}
      className={cn(
        'h-8 w-8 rounded-lg border-border text-muted-foreground transition-all',
        colorMap[color],
        className,
      )}
      onClick={onClick}
    >
      {icon}
    </Button>
  );
}

export interface ActionButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

const alignMap = { left: 'justify-start', center: 'justify-center', right: 'justify-end' };

/** ActionButtonGroup — horizontal group of ActionButtons for table rows. */
export function ActionButtonGroup({ children, className, align = 'right' }: ActionButtonGroupProps) {
  return (
    <div className={cn('flex items-center gap-1.5', alignMap[align], className)}>{children}</div>
  );
}