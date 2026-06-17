import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface GradientCardProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: LucideIcon;
  /** Tailwind gradient classes for the card background, e.g. "from-primary to-secondary" */
  gradient?: string;
  /** Footer / action slot */
  footer?: React.ReactNode;
  /** Click handler — adds cursor + active feedback */
  onClick?: () => void;
  /** Animation delay (ms) */
  delay?: number;
  className?: string;
  children?: React.ReactNode;
}

/**
 * GradientCard — vivid gradient card (hero/quick-action) dengan icon chip.
 * Dipakai untuk highlight di dashboard employee atau CTA.
 */
export function GradientCard({
  title,
  description,
  icon: Icon,
  gradient = 'from-primary to-secondary',
  footer,
  onClick,
  delay = 0,
  className,
  children,
}: GradientCardProps) {
  return (
    <Card
      onClick={onClick}
      className={cn(
        'relative overflow-hidden border-0 text-primary-foreground shadow-lg',
        'bg-gradient-to-br',
        gradient,
        'animate-fade-in transition-all duration-300',
        onClick && 'cursor-pointer hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.99]',
        className,
      )}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      {/* decorative blob */}
      <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <CardContent className="relative p-5">
        <div className="flex items-start gap-3">
          {Icon && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Icon className="h-5 w-5" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-extrabold tracking-tight">{title}</h3>
            {description && (
              <p className="text-xs text-primary-foreground/80 mt-0.5">{description}</p>
            )}
          </div>
        </div>
        {children && <div className="mt-4">{children}</div>}
        {footer && <div className="mt-4 pt-3 border-t border-white/15">{footer}</div>}
      </CardContent>
    </Card>
  );
}

export default GradientCard;