import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { cn } from '@/react-app/lib/utils';

interface HistoricalDataPoint {
  time: string;
  polPercentage: number;
  throughput: number;
  qualityScore: number;
}

interface RealTimeChartsProps {
  data: HistoricalDataPoint[];
  className?: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-xs text-muted-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-mono" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toFixed(1)}{entry.name === 'Pol %' ? '%' : entry.name === 'Throughput' ? ' t/hr' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function PolTrendChart({ data, className }: RealTimeChartsProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
          Pol % Trend (Real-Time)
        </h3>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-cyan-400 rounded" />
            <span className="text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-emerald-400 rounded opacity-50" />
            <span className="text-muted-foreground">High (13%+)</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id="polGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(187, 100%, 42%)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(187, 100%, 42%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
            axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[8, 18]}
            tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
            axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
            tickLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={13} stroke="hsl(142, 76%, 36%)" strokeDasharray="5 5" strokeOpacity={0.5} />
          <ReferenceLine y={11} stroke="hsl(45, 93%, 47%)" strokeDasharray="5 5" strokeOpacity={0.3} />
          <Area
            type="monotone"
            dataKey="polPercentage"
            name="Pol %"
            stroke="hsl(187, 100%, 42%)"
            strokeWidth={2}
            fill="url(#polGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ThroughputChart({ data, className }: RealTimeChartsProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
          Cane Throughput
        </h3>
        <span className="text-xs text-muted-foreground">tons/hour</span>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
            axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[0, 80]}
            tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
            axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="throughput"
            name="Throughput"
            fill="hsl(187, 100%, 42%)"
            radius={[2, 2, 0, 0]}
            opacity={0.8}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function QualityDistributionChart({ data, className }: RealTimeChartsProps) {
  // Calculate quality distribution
  const qualityCounts = data.reduce(
    (acc, point) => {
      if (point.polPercentage >= 13) acc.high++;
      else if (point.polPercentage >= 11) acc.medium++;
      else acc.low++;
      return acc;
    },
    { high: 0, medium: 0, low: 0 }
  );

  const distributionData = [
    { name: 'High', value: qualityCounts.high, fill: 'hsl(142, 76%, 36%)' },
    { name: 'Medium', value: qualityCounts.medium, fill: 'hsl(45, 93%, 47%)' },
    { name: 'Low', value: qualityCounts.low, fill: 'hsl(0, 84%, 60%)' },
  ];

  const total = qualityCounts.high + qualityCounts.medium + qualityCounts.low;

  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', className)}>
      <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
        Quality Classification
      </h3>
      <div className="space-y-3">
        {distributionData.map((item) => (
          <div key={item.name} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">{item.name}</span>
              <span className="font-mono" style={{ color: item.fill }}>
                {item.value} ({((item.value / total) * 100).toFixed(0)}%)
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(item.value / total) * 100}%`,
                  backgroundColor: item.fill,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Total Samples</span>
          <span className="font-mono text-cyan-400">{total}</span>
        </div>
      </div>
    </div>
  );
}
