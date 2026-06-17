import * as React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  onClick?: () => void;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  /** Show a home icon as the first item (in addition to `items`). */
  showHome?: boolean;
  onHomeClick?: () => void;
  /** Custom separator. Defaults to ChevronRight. */
  separator?: React.ReactNode;
}

/**
 * Breadcrumb — themed navigation trail with separators and optional home icon.
 */
export function Breadcrumb({
  items,
  showHome,
  onHomeClick,
  separator,
  className,
  ...props
}: BreadcrumbProps) {
  const sep = separator ?? <ChevronRight className="h-3 w-3 text-muted-foreground/60" />;
  const all: (BreadcrumbItem & { _home?: boolean })[] = showHome
    ? [{ label: '', icon: Home, onClick: onHomeClick, _home: true }, ...items]
    : items;

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-xs', className)} {...props}>
      {all.map((it, i) => {
        const isLast = i === all.length - 1;
        const Icon = it.icon;
        const interactive = (it.href || it.onClick) && !isLast;
        const content = (
          <span className={cn('inline-flex items-center gap-1.5', it._home && 'px-0.5')}>
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {it.label}
          </span>
        );

        return (
          <React.Fragment key={i}>
            {interactive ? (
              it.href ? (
                <a
                  href={it.href}
                  onClick={it.onClick}
                  className="text-muted-foreground hover:text-foreground font-medium transition-colors"
                >
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={it.onClick}
                  className="text-muted-foreground hover:text-foreground font-medium transition-colors"
                >
                  {content}
                </button>
              )
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={cn(isLast ? 'text-foreground font-bold' : 'text-muted-foreground font-medium')}
              >
                {content}
              </span>
            )}
            {!isLast && <span className="flex items-center">{sep}</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;