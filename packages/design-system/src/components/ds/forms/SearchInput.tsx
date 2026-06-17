import { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Show a clear (×) button on the right when value is non-empty. */
  onClear?: () => void;
  /** Wrapper class for sizing/width control. */
  wrapperClassName?: string;
}

/**
 * SearchInput — Input with a left search icon and optional right clear button.
 * Self-contained, depends only on shadcn `Input` + lucide.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ onClear, wrapperClassName, className, value, placeholder = 'Cari...', ...rest }, ref) => {
    const showClear = onClear && typeof value === 'string' && value.length > 0;
    return (
      <div className={cn('relative w-full max-w-sm', wrapperClassName)}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={ref}
          value={value}
          placeholder={placeholder}
          className={cn('pl-9', showClear && 'pr-9', className)}
          {...rest}
        />
        {showClear && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  },
);
SearchInput.displayName = 'SearchInput';