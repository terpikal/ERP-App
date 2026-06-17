import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer, Legend,
} from 'recharts';

export interface GradientLineSeries {
  /** dataKey in the data rows */
  key: string;
  /** Display name in tooltip/legend */
  name: string;
  /** Any valid CSS color, e.g. "hsl(var(--primary))" */
  color: string;
  /** Set true to render a dashed line. */
  dashed?: boolean;
}

export interface GradientLineChartProps {
  data: Array<Record<string, string | number>>;
  /** Field name used for X axis (default: "name") */
  xKey?: string;
  series: GradientLineSeries[];
  height?: number;
  /** Render a soft gradient fill below each line (single-series only). */
  withArea?: boolean;
  /** Show legend at the bottom. */
  showLegend?: boolean;
  /** Y-axis domain override, e.g. [0, 100]. */
  yDomain?: [number | string, number | string];
}

/**
 * GradientLineChart — smooth multi-series line chart with rounded dots,
 * optional area fill, themed tooltip, and consistent styling with
 * GradientBarChart. Recharts-based.
 */
export function GradientLineChart({
  data,
  xKey = 'name',
  series,
  height = 280,
  withArea = false,
  showLegend = false,
  yDomain,
}: GradientLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`line-grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0} />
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
          domain={yDomain}
        />
        <RechartsTooltip
          cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1 }}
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
        {showLegend && (
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
            formatter={(v) => <span className="text-muted-foreground">{v}</span>}
          />
        )}
        {series.map((s) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.name}
            stroke={s.color}
            strokeWidth={2.5}
            strokeDasharray={s.dashed ? '5 4' : undefined}
            dot={{ r: 3.5, fill: s.color, strokeWidth: 0 }}
            activeDot={{ r: 5, stroke: 'hsl(var(--background))', strokeWidth: 2 }}
            fill={withArea ? `url(#line-grad-${s.key})` : undefined}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export default GradientLineChart;