import { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Calendar } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface HistoricalAnalyticsProps {
  className?: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-mono" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toFixed(1) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function HistoricalDataAnalytics({ className }: HistoricalAnalyticsProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'season'>('week');

  // Generate daily pol trend data
  const dailyPolTrend = Array.from({ length: timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90) + i);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      pol: 11.5 + Math.sin(i / 5) * 1.5 + Math.random() * 0.5,
      recovery: 9.5 + Math.sin(i / 5) * 1.2 + Math.random() * 0.4,
    };
  });

  // Quality distribution over time
  const qualityOverTime = Array.from({ length: timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90) + i);
    const total = 80 + Math.random() * 40;
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      high: total * (0.5 + Math.random() * 0.2),
      medium: total * (0.2 + Math.random() * 0.1),
      low: total * (0.1 + Math.random() * 0.1),
    };
  });

  // Seasonal recovery estimates
  const seasonalData = [
    { month: 'Oct', estimate: 10.2, actual: 10.1 },
    { month: 'Nov', estimate: 10.8, actual: 10.9 },
    { month: 'Dec', estimate: 11.2, actual: 11.0 },
    { month: 'Jan', estimate: 11.5, actual: 11.6 },
    { month: 'Feb', estimate: 11.8, actual: 11.7 },
    { month: 'Mar', estimate: 11.3, actual: null },
    { month: 'Apr', estimate: 10.9, actual: null },
  ];

  // Performance comparison
  const performanceData = [
    { metric: 'Pol %', current: 13.2, target: 13.0, lastYear: 12.5 },
    { metric: 'Recovery', current: 11.1, target: 11.0, lastYear: 10.6 },
    { metric: 'Efficiency', current: 92.4, target: 90.0, lastYear: 88.5 },
    { metric: 'Throughput', current: 58.2, target: 55.0, lastYear: 52.0 },
  ];

  return (
    <div className={cn('space-y-4', className)}>
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-medium text-foreground">Historical Analytics</h2>
        </div>
        <div className="flex gap-1 p-1 bg-muted/50 rounded-lg">
          {(['week', 'month', 'season'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                'px-3 py-1.5 rounded text-xs font-medium uppercase tracking-wider transition-colors',
                timeRange === range
                  ? 'bg-cyan-500 text-white'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Daily Pol Trend */}
      <div className="p-4 rounded-lg border border-border bg-card">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
          Daily Pol % Trend
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={dailyPolTrend} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <defs>
              <linearGradient id="polGradientHist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(187, 100%, 42%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(187, 100%, 42%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
              axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
              tickLine={false}
              interval={timeRange === 'week' ? 0 : timeRange === 'month' ? 4 : 14}
            />
            <YAxis
              domain={[9, 15]}
              tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
              axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="pol"
              name="Pol %"
              stroke="hsl(187, 100%, 42%)"
              strokeWidth={2}
              fill="url(#polGradientHist)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Quality Distribution Over Time */}
      <div className="p-4 rounded-lg border border-border bg-card">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
          Quality Distribution Over Time
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={qualityOverTime.slice(-14)} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
              axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
              axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="high" name="High" stackId="a" fill="hsl(142, 76%, 36%)" />
            <Bar dataKey="medium" name="Medium" stackId="a" fill="hsl(45, 93%, 47%)" />
            <Bar dataKey="low" name="Low" stackId="a" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-emerald-500" />
            <span className="text-xs text-muted-foreground">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-amber-500" />
            <span className="text-xs text-muted-foreground">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-500" />
            <span className="text-xs text-muted-foreground">Low</span>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Seasonal Recovery */}
        <div className="p-4 rounded-lg border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Seasonal Recovery Estimates
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={seasonalData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
                axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
                tickLine={false}
              />
              <YAxis
                domain={[9, 13]}
                tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
                axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="estimate"
                name="Estimate"
                stroke="hsl(215, 20%, 65%)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: 'hsl(215, 20%, 65%)', strokeWidth: 0, r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="actual"
                name="Actual"
                stroke="hsl(142, 76%, 36%)"
                strokeWidth={2}
                dot={{ fill: 'hsl(142, 76%, 36%)', strokeWidth: 0, r: 4 }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-muted-foreground" style={{ borderStyle: 'dashed' }} />
              <span className="text-xs text-muted-foreground">Estimate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Actual</span>
            </div>
          </div>
        </div>

        {/* Performance Comparison */}
        <div className="p-4 rounded-lg border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Performance Comparison
          </h3>
          <div className="space-y-4">
            {performanceData.map((item) => {
              const percentOfTarget = (item.current / item.target) * 100;
              const vsLastYear = ((item.current - item.lastYear) / item.lastYear) * 100;
              
              return (
                <div key={item.metric} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground font-medium">{item.metric}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-cyan-400">{item.current}</span>
                      <span className={cn(
                        'text-xs font-mono',
                        vsLastYear >= 0 ? 'text-emerald-400' : 'text-red-400'
                      )}>
                        {vsLastYear >= 0 ? '+' : ''}{vsLastYear.toFixed(1)}% YoY
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all',
                        percentOfTarget >= 100 ? 'bg-emerald-500' : 'bg-cyan-500'
                      )}
                      style={{ width: `${Math.min(100, percentOfTarget)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>Target: {item.target}</span>
                    <span>Last Year: {item.lastYear}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
