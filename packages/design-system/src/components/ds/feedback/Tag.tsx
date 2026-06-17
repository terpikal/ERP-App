import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

type TagTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
type TagSize = 'sm' | 'md';

export interface TagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  /** Visual tone. Defaults to 'neutral'. */
  tone?: TagTone;
  /** Size. Defaults to 'md'. */
  size?: TagSize;
  /** Optional leading icon. */
  icon?: React.ComponentType<{ className?: string }>;
  /** Show a close button — fires `onRemove`. */
  removable?: boolean;
  onRemove?: () => void;
  /** Makes the whole tag clickable (renders as button). */
  onClick?: () => void;
}

const toneMap: Record<TagTone, string> = {
  neutral: 'bg-muted text-foreground border-border',
  primary: 'bg-primary/10 text-primary border-primary/20',
  success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
  danger:  'bg-destructive/10 text-destructive border-destructive/20',
  info:    'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
};

const sizeMap: Record<TagSize, string> = {
  sm: 'h-5 px-2 text-[10px] gap-1',
  md: 'h-6 px-2.5 text-[11px] gap-1.5',
};

/**
 * Tag — compact pill for labels, categories, or filter chips. Supports tones,
 * optional icon, removable close button, and click handling.
 */
export function Tag({
  tone = 'neutral',
  size = 'md',
  icon: Icon,
  removable,
  onRemove,
  onClick,
  className,
  children,
  ...props
}: TagProps) {
  const Comp = (onClick ? 'button' : 'span') as React.ElementType;

  return (
    <Comp
      onClick={onClick}
      className={cn(
        'inline-flex items-center rounded-full border font-semibold whitespace-nowrap transition-colors',
        toneMap[tone],
        sizeMap[size],
        onClick && 'hover:brightness-95 cursor-pointer',
        className,
      )}
      {...props}
    >
      {Icon && <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />}
      {children}
      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label="Hapus"
          className="-mr-1 ml-0.5 rounded-full p-0.5 hover:bg-foreground/10"
        >
          <X className={size === 'sm' ? 'h-2.5 w-2.5' : 'h-3 w-3'} />
        </button>
      )}
    </Comp>
  );
}

export default Tag;