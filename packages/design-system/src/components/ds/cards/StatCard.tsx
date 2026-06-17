import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  /** Tailwind gradient classes, e.g. "from-white to-white" */
  gradient?: string;
  /** Icon container bg, e.g. "bg-primary/10" */
  iconBg?: string;
  /** Icon color, e.g. "text-primary" */
  iconColor?: string;
  /** Ring color, e.g. "ring-gray-200" */
  ring?: string;
  /** Animation delay in ms */
  delay?: number;
  className?: string;
}

/**
 * StatCard — compact KPI card with icon, value, and label.
 * Uses semantic tokens; customize via prop classes.
 */
export function StatCard({
  label,
  value,
  icon: Icon,
  gradient = 'from-card to-card',
  iconBg = 'bg-primary/10',
  iconColor = 'text-primary',
  ring = 'ring-border',
  delay = 0,
  className,
}: StatCardProps) {
  return (
    <Card
      className={
        `border-0 ring-1 ${ring} bg-gradient-to-br ${gradient} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 animate-fade-in ` +
        (className ?? '')
      }
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <CardContent className="p-5 flex items-center gap-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg} shadow-sm`}>
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
        <div>
          <p className="text-2xl font-extrabold leading-none tracking-tight">{value}</p>
          <p className="text-xs text-muted-foreground font-medium mt-1">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default StatCard;