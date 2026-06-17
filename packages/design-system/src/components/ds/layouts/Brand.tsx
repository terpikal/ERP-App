import { Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface BrandProps {
  /** Brand title, e.g. "Admin Panel" */
  title?: string;
  /** Subtitle below the title, e.g. "HR Management" */
  subtitle?: string;
  /** Lucide icon shown in the logo square. Defaults to Shield. */
  icon?: LucideIcon;
  /** When true, only the logo square is rendered. */
  compact?: boolean;
  className?: string;
}

/**
 * Brand — logo square + optional title/subtitle.
 * Uses semantic tokens (primary, secondary, primary-foreground, muted-foreground).
 */
export function Brand({
  title = 'Admin Panel',
  subtitle = 'HR Management',
  icon: Icon = Shield,
  compact,
  className,
}: BrandProps) {
  return (
    <div className={'flex items-center gap-2.5 ' + (className ?? '')}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25">
        <Icon className="h-[18px] w-[18px] text-primary-foreground" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <p className="font-extrabold text-sm tracking-tight">{title}</p>
          {subtitle && <p className="text-[10px] text-muted-foreground">{subtitle}</p>}
        </div>
      )}
    </div>
  );
}

export default Brand;