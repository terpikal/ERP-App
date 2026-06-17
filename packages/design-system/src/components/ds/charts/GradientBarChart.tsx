import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer,
} from 'recharts';

export interface GradientBarSeries {
  /** dataKey in the data rows */
  key: string;
  /** Display name in tooltip/legend */
  name: string;
  /** Any valid CSS color, e.g. "hsl(var(--primary))" */
  color: string;
}

export interface GradientBarChartProps {
  data: Array<Record<string, string | number>>;
  /** Field name used for X axis (default: "name") */
  xKey?: string;
  series: GradientBarSeries[];
  height?: number;
}

/**
 * GradientBarChart — modern grouped bar chart with vertical linear gradients,
 * rounded tops, no vertical gridlines, and themed tooltip. Recharts-based.
 */
export function GradientBarChart({ data, xKey = 'name', series, height = 280 }: GradientBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barGap={3} barCategoryGap="20%">
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={1} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0.7} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
        <XAxis
          dataKey={xKey}
          fontSize={12}
          fontWeight={600}
          tickLine={false}
          axisLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
          dy={8}
        />
        <YAxis
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
          dx={-4}
          width={32}
        />
        <RechartsTooltip
          cursor={{ fill: 'hsl(var(--muted))', radius: 8 }}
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
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.name} fill={`url(#grad-${s.key})`} radius={[6, 6, 2, 2]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}