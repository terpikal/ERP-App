import * as React from 'react';
import { Filter, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export interface FilterBarProps {
  children?: React.ReactNode;
  /** Right-aligned actions (e.g. Export button). */
  actions?: React.ReactNode;
  className?: string;
}

/**
 * FilterBar — horizontal container for inline filter controls.
 * Compose with SearchInput, Select, DatePicker, etc. inside.
 */
export function FilterBar({ children, actions, className }: FilterBarProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {children}
      {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export interface ActiveFiltersProps {
  filters: string[];
  onRemove?: (filter: string) => void;
  onClearAll?: () => void;
  label?: string;
  className?: string;
}

/**
 * ActiveFilters — chip row showing applied filters with remove/clear-all.
 */
export function ActiveFilters({
  filters,
  onRemove,
  onClearAll,
  label = 'Filter aktif:',
  className,
}: ActiveFiltersProps) {
  if (filters.length === 0) return null;
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <Filter className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="text-xs text-muted-foreground mr-1">{label}</span>
      {filters.map((filter) => (
        <Badge key={filter} variant="secondary" className="gap-1 pl-2 pr-1 py-0.5 text-xs">
          {filter}
          {onRemove && (
            <button
              type="button"
              onClick={() => onRemove(filter)}
              className="rounded-full hover:bg-muted-foreground/20 p-0.5 transition-colors"
              aria-label={`Remove ${filter}`}
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </Badge>
      ))}
      {onClearAll && (
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs text-muted-foreground hover:text-foreground underline transition-colors"
        >
          Hapus semua
        </button>
      )}
    </div>
  );
}

export default FilterBar;