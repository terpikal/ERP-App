import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Menu as MenuIcon, ChevronRight } from 'lucide-react';

export interface IconRailItem {
  key: string;
  label: string;
  icon: LucideIcon;
}

export interface IconRailProps {
  items: IconRailItem[];
  activeKey: string;
  onChange: (key: string) => void;
  /** Controlled expand state. Omit for uncontrolled (default collapsed). */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Optional header content shown above the toggle when expanded (e.g. <Brand />). */
  header?: React.ReactNode;
  className?: string;
}

/**
 * IconRail — a slim collapsible icon rail. Default collapsed (w-14), expands to w-[210px].
 * Uses semantic tokens (bg-muted, bg-background, primary).
 */
export function IconRail({
  items,
  activeKey,
  onChange,
  expanded: expandedProp,
  onExpandedChange,
  header,
  className,
}: IconRailProps) {
  const [internal, setInternal] = useState(false);
  const expanded = expandedProp ?? internal;
  const setExpanded = (v: boolean) => {
    if (onExpandedChange) onExpandedChange(v);
    if (expandedProp === undefined) setInternal(v);
  };

  return (
    <div
      className={
        'bg-muted border-r flex flex-col transition-all duration-300 ease-out overflow-hidden ' +
        (expanded ? 'w-[210px]' : 'w-14') +
        ' ' +
        (className ?? '')
      }
    >
      <div className="h-14 border-b border-border/60 flex items-center px-3 shrink-0 gap-2">
        {expanded && header && <div className="flex-1 min-w-0">{header}</div>}
        <button
          onClick={() => setExpanded(!expanded)}
          className={
            'h-9 w-9 rounded-lg hover:bg-background flex items-center justify-center text-muted-foreground shrink-0 ' +
            (expanded ? '' : 'mx-auto')
          }
          aria-label={expanded ? 'Collapse rail' : 'Expand rail'}
        >
          {expanded ? <ChevronRight className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      <div className="flex flex-col py-3 gap-1 px-2">
        {items.map((it) => {
          const isActive = it.key === activeKey;
          return (
            <button
              key={it.key}
              onClick={() => onChange(it.key)}
              className={
                'flex items-center gap-3 rounded-xl transition-all ' +
                (expanded
                  ? 'px-3 py-2.5 text-xs font-semibold w-full'
                  : 'h-10 w-10 justify-center mx-auto') +
                ' ' +
                (isActive
                  ? expanded
                    ? 'bg-background text-primary ring-1 ring-primary/20'
                    : 'bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'text-muted-foreground hover:bg-background hover:text-foreground')
              }
            >
              <it.icon className={expanded ? 'h-4 w-4 shrink-0' : 'h-[18px] w-[18px]'} />
              {expanded && <span className="truncate text-left flex-1">{it.label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default IconRail;