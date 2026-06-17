import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PageHeaderBreadcrumb {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface PageHeaderProps {
  /** Main page title (H1). */
  title: React.ReactNode;
  /** Optional supporting description. */
  description?: React.ReactNode;
  /** Optional breadcrumb trail (first item = root). */
  breadcrumbs?: PageHeaderBreadcrumb[];
  /** Right-aligned action slot (buttons, filters, dll). */
  actions?: React.ReactNode;
  /** Optional leading icon/chip. */
  icon?: React.ReactNode;
  className?: string;
}

/**
 * PageHeader — standar judul halaman dengan breadcrumb opsional & action slot.
 * Cocok untuk semua halaman admin (Dashboard, Tabel, Detail).
 */
export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  icon,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3 pb-5 border-b mb-6', className)}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1 text-xs text-muted-foreground">
          {breadcrumbs.map((b, i) => {
            const isLast = i === breadcrumbs.length - 1;
            const content = (
              <span
                className={cn(
                  'font-medium',
                  isLast ? 'text-foreground' : 'hover:text-foreground transition-colors',
                )}
              >
                {b.label}
              </span>
            );
            return (
              <React.Fragment key={i}>
                {b.href ? (
                  <a href={b.href}>{content}</a>
                ) : b.onClick ? (
                  <button type="button" onClick={b.onClick}>{content}</button>
                ) : (
                  content
                )}
                {!isLast && <ChevronRight className="h-3 w-3 opacity-50" />}
              </React.Fragment>
            );
          })}
        </nav>
      )}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          {icon && <div className="shrink-0">{icon}</div>}
          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight truncate">{title}</h1>
            {description && (
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
            )}
          </div>
        </div>
        {actions && <div className="shrink-0 flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export default PageHeader;