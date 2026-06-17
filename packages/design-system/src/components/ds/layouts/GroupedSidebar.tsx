import type { LucideIcon } from 'lucide-react';
import { ChevronDown } from 'lucide-react';

export interface GroupedSidebarItem {
  title: string;
  icon: LucideIcon;
  active?: boolean;
  expandable?: boolean;
  onClick?: () => void;
}

export interface GroupedSidebarGroup {
  label: string;
  items: GroupedSidebarItem[];
}

export interface GroupedSidebarProps {
  groups: GroupedSidebarGroup[];
  /** Optional header shown above the groups (typically a <Brand /> component). */
  header?: React.ReactNode;
  width?: number;
  className?: string;
}

/**
 * GroupedSidebar — grouped menu sidebar with section labels and icon tiles.
 * Uses semantic tokens (bg-background, primary, muted-foreground).
 */
export function GroupedSidebar({
  groups,
  header,
  width = 230,
  className,
}: GroupedSidebarProps) {
  return (
    <aside
      className={'bg-background border-r flex flex-col overflow-hidden ' + (className ?? '')}
      style={{ width }}
    >
      {header && <div className="h-14 px-4 flex items-center border-b">{header}</div>}
      <div className="flex-1 py-3 px-2 space-y-5">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-2 text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60 font-bold">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <button
                  key={item.title}
                  onClick={item.onClick}
                  className={
                    'group/item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs cursor-pointer transition-all duration-300 ease-out ' +
                    (item.active
                      ? 'bg-gradient-to-r from-primary/15 to-primary/8 text-primary font-semibold shadow-lg shadow-primary/15 ring-1 ring-primary/20'
                      : 'text-muted-foreground hover:bg-primary/10 hover:text-primary')
                  }
                >
                  <div
                    className={
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all ' +
                      (item.active ? 'bg-primary shadow-md shadow-primary/30' : 'bg-primary/10')
                    }
                  >
                    <item.icon
                      className={'h-4 w-4 ' + (item.active ? 'text-primary-foreground' : 'text-primary')}
                    />
                  </div>
                  <span className="flex-1 truncate text-left">{item.title}</span>
                  {item.expandable && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default GroupedSidebar;