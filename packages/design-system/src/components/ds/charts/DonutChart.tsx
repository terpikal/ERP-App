import * as React from 'react';
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer,
} from 'recharts';
import { cn } from '@/lib/utils';

export interface DonutSlice {
  name: string;
  value: number;
  color: string;
}

export interface DonutChartProps {
  data: DonutSlice[];
  /** Render solid pie instead of donut. */
  variant?: 'donut' | 'pie';
  height?: number;
  /** Show a legend with colored dots and value/percent. */
  showLegend?: boolean;
  /** Legend value formatter — defaults to percentage. */
  legendValue?: (slice: DonutSlice, percent: number) => string;
  /** Optional center label (donut only). */
  centerLabel?: React.ReactNode;
  /** Optional center value (donut only). Defaults to the total. */
  centerValue?: React.ReactNode;
  /** Wrap class. */
  className?: string;
}

/**
 * DonutChart — themed pie / donut with optional center label and
 * side legend. Recharts-based, matches the design system tooltip.
 */
export function DonutChart({
  data,
  variant = 'donut',
  height = 240,
  showLegend = true,
  legendValue,
  centerLabel,
  centerValue,
  className,
}: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const isDonut = variant === 'donut';

  return (
    <div className={cn('flex items-center gap-6', className)}>
      <div className="relative shrink-0" style={{ width: height, height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={isDonut ? '62%' : 0}
              outerRadius="92%"
              paddingAngle={isDonut ? 3 : 0}
              dataKey="value"
              stroke="hsl(var(--background))"
              strokeWidth={isDonut ? 2 : 1}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <RechartsTooltip
              contentStyle={{
                borderRadius: '0.75rem',
                border: 'none',
                background: 'hsl(var(--card))',
                boxShadow: '0 8px 24px -4px rgba(0,0,0,0.12), 0 0 0 1px hsl(var(--border))',
                fontSize: 12,
                fontWeight: 500,
                padding: '8px 14px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        {isDonut && (centerLabel || centerValue !== undefined || total > 0) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-2xl font-bold leading-tight">
              {centerValue ?? total}
            </div>
            {centerLabel && (
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                {centerLabel}
              </div>
            )}
          </div>
        )}
      </div>

      {showLegend && (
        <ul className="flex-1 space-y-2 min-w-0">
          {data.map((s) => {
            const pct = total > 0 ? (s.value / total) * 100 : 0;
            return (
              <li key={s.name} className="flex items-center gap-2.5 text-sm">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span className="font-medium text-foreground truncate flex-1">{s.name}</span>
                <span className="text-muted-foreground tabular-nums text-xs">
                  {legendValue ? legendValue(s, pct) : `${pct.toFixed(0)}%`}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default DonutChart;