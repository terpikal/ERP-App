import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SidebarMenuItemProps {
  icon: LucideIcon;
  title: string;
  active?: boolean;
  trailing?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

/**
 * SidebarMenuItem — expanded menu row with icon tile, label, and active state.
 * Pair with `<SidebarMenuItemCollapsed />` for icon-only rails.
 */
export function SidebarMenuItem({
  icon: Icon,
  title,
  active,
  trailing,
  onClick,
  className,
}: SidebarMenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group/item w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all duration-300 ease-out',
        active
          ? 'bg-gradient-to-r from-primary/15 to-primary/8 text-primary font-semibold shadow-lg shadow-primary/15 ring-1 ring-primary/20'
          : 'text-muted-foreground hover:bg-primary/10 hover:text-primary',
        className,
      )}
    >
      <div
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all',
          active ? 'bg-primary shadow-md shadow-primary/30' : 'bg-primary/10',
        )}
      >
        <Icon className={cn('h-[18px] w-[18px]', active ? 'text-primary-foreground' : 'text-primary')} />
      </div>
      <span className="flex-1 truncate text-left">{title}</span>
      {trailing}
    </button>
  );
}

export interface SidebarMenuItemCollapsedProps {
  icon: LucideIcon;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  className?: string;
}

/** SidebarMenuItemCollapsed — icon-only variant for narrow rails. */
export function SidebarMenuItemCollapsed({
  icon: Icon,
  active,
  onClick,
  title,
  className,
}: SidebarMenuItemCollapsedProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        'flex h-9 w-9 items-center justify-center rounded-lg transition-all',
        active ? 'bg-primary shadow-md shadow-primary/30' : 'bg-primary/10 hover:bg-primary/25',
        className,
      )}
    >
      <Icon className={cn('h-[18px] w-[18px]', active ? 'text-primary-foreground' : 'text-primary')} />
    </button>
  );
}