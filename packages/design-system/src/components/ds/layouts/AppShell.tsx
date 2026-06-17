import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Brand } from './Brand';
import { IconRail, type IconRailItem } from './IconRail';
import { GroupedSidebar, type GroupedSidebarGroup } from './GroupedSidebar';

export interface AppShellModule extends IconRailItem {
  groups: GroupedSidebarGroup[];
}

export interface AppShellProps {
  modules: AppShellModule[];
  /** Initial active module key. Defaults to the first module. */
  defaultModuleKey?: string;
  /** Initial rail expand state. Defaults to false (collapsed). */
  defaultRailExpanded?: boolean;
  /** Sidebar header (typically <Brand />). */
  sidebarHeader?: React.ReactNode;
  /** Top header content rendered inside the main column. */
  topbar?: React.ReactNode;
  /** Main page content. */
  children?: React.ReactNode;
  className?: string;
  /** Min height for the shell container. Defaults to '100vh'. */
  minHeight?: string | number;
}

/**
 * AppShell — dual sidebar (icon rail + grouped menu) + topbar + content.
 * Drop-in shell for admin/dashboard apps. Uses semantic tokens only.
 */
export function AppShell({
  modules,
  defaultModuleKey,
  defaultRailExpanded = false,
  sidebarHeader = <Brand />,
  topbar,
  children,
  className,
  minHeight = '100vh',
}: AppShellProps) {
  const [activeKey, setActiveKey] = useState(defaultModuleKey ?? modules[0]?.key ?? '');
  const [railExpanded, setRailExpanded] = useState(defaultRailExpanded);
  const current = modules.find((m) => m.key === activeKey) ?? modules[0];

  const railItems: IconRailItem[] = modules.map(({ key, label, icon }) => ({ key, label, icon }));

  return (
    <div
      className={'flex bg-muted/30 overflow-hidden ' + (className ?? '')}
      style={{ minHeight }}
    >
      <IconRail
        items={railItems}
        activeKey={activeKey}
        onChange={setActiveKey}
        expanded={railExpanded}
        onExpandedChange={setRailExpanded}
      />
      <GroupedSidebar groups={current?.groups ?? []} header={sidebarHeader} />
      <div className="flex-1 flex flex-col min-w-0">
        {topbar && (
          <div className="h-14 border-b bg-background flex items-center justify-between px-5">
            {topbar}
          </div>
        )}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}

export type { IconRailItem } from './IconRail';
export type { GroupedSidebarGroup, GroupedSidebarItem } from './GroupedSidebar';
export default AppShell;

// Re-export for convenience
export { Brand } from './Brand';

// Helper alias for icon prop typing
export type AppShellIcon = LucideIcon;