import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import { cn } from '@/react-app/lib/utils';

interface ControlRoomAnalyticsProps {
  dailyStats: {
    totalCaneProcessed: number;
    averagePol: number;
    sugarRecovery: number;
    highQualityBatches: number;
    lowQualityBatches: number;
    millEfficiency: number;
  };
  className?: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-mono" style={{ color: entry.color }}>
            {entry.value.toFixed(1)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function ControlRoomAnalytics({ dailyStats, className }: ControlRoomAnalyticsProps) {
  // Generate hourly data for the day
  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    processed: Math.floor(1500 + Math.random() * 1000),
    pol: 11 + Math.random() * 4,
    recovery: 9 + Math.random() * 3,
  }));

  // Pol distribution histogram
  const polDistribution = [
    { range: '8-9%', count: Math.floor(Math.random() * 10) + 2, color: 'hsl(0, 84%, 60%)' },
    { range: '9-10%', count: Math.floor(Math.random() * 15) + 5, color: 'hsl(0, 84%, 60%)' },
    { range: '10-11%', count: Math.floor(Math.random() * 20) + 10, color: 'hsl(45, 93%, 47%)' },
    { range: '11-12%', count: Math.floor(Math.random() * 25) + 15, color: 'hsl(45, 93%, 47%)' },
    { range: '12-13%', count: Math.floor(Math.random() * 30) + 20, color: 'hsl(142, 76%, 36%)' },
    { range: '13-14%', count: Math.floor(Math.random() * 35) + 25, color: 'hsl(142, 76%, 36%)' },
    { range: '14-15%', count: Math.floor(Math.random() * 25) + 15, color: 'hsl(142, 76%, 36%)' },
    { range: '15%+', count: Math.floor(Math.random() * 15) + 5, color: 'hsl(142, 76%, 36%)' },
  ];

  // Quality pie data
  const qualityPieData = [
    { name: 'High', value: dailyStats.highQualityBatches, fill: 'hsl(142, 76%, 36%)' },
    { name: 'Medium', value: Math.floor((dailyStats.highQualityBatches + dailyStats.lowQualityBatches) * 0.3), fill: 'hsl(45, 93%, 47%)' },
    { name: 'Low', value: dailyStats.lowQualityBatches, fill: 'hsl(0, 84%, 60%)' },
  ];

  // Heatmap data (simplified as a grid)
  const heatmapData = Array.from({ length: 7 }, (_, dayIndex) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][dayIndex],
    hours: Array.from({ length: 8 }, () => Math.floor(Math.random() * 100)),
  }));

  return (
    <div className={cn('space-y-4', className)}>
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg border border-border bg-card">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Daily Processed</p>
          <p className="text-2xl font-bold text-foreground font-mono mt-1">
            {(dailyStats.totalCaneProcessed / 1000).toFixed(1)}<span className="text-sm text-muted-foreground ml-1">tons</span>
          </p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-card">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Avg Pol %</p>
          <p className="text-2xl font-bold text-cyan-400 font-mono mt-1">
            {dailyStats.averagePol.toFixed(2)}%
          </p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-card">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Sugar Recovery</p>
          <p className="text-2xl font-bold text-emerald-400 font-mono mt-1">
            {dailyStats.sugarRecovery.toFixed(2)}%
          </p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-card">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Mill Efficiency</p>
          <p className="text-2xl font-bold text-purple-400 font-mono mt-1">
            {dailyStats.millEfficiency.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pol Distribution Histogram */}
        <div className="p-4 rounded-lg border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Pol % Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={polDistribution} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
              <XAxis
                dataKey="range"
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
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {polDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recovery Trend */}
        <div className="p-4 rounded-lg border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Recovery Trend (Hourly)
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={hourlyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 28%, 25%)" vertical={false} />
              <XAxis
                dataKey="hour"
                tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
                axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
                tickLine={false}
                interval={3}
              />
              <YAxis
                domain={[8, 14]}
                tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 10 }}
                axisLine={{ stroke: 'hsl(215, 28%, 25%)' }}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="recovery"
                stroke="hsl(142, 76%, 36%)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Quality Distribution Pie */}
        <div className="p-4 rounded-lg border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Quality Distribution
          </h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width={150} height={150}>
              <PieChart>
                <Pie
                  data={qualityPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {qualityPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {qualityPieData.map((item) => (
              <div key={item.name} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                <span className="text-xs text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cane Supply Heatmap (simplified) */}
        <div className="lg:col-span-2 p-4 rounded-lg border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Weekly Cane Supply Heatmap
          </h3>
          <div className="space-y-1">
            {heatmapData.map((day) => (
              <div key={day.day} className="flex items-center gap-1">
                <span className="w-8 text-xs text-muted-foreground">{day.day}</span>
                <div className="flex gap-1 flex-1">
                  {day.hours.map((value, idx) => (
                    <div
                      key={idx}
                      className="flex-1 h-6 rounded"
                      style={{
                        backgroundColor: `hsl(187, 100%, ${20 + value * 0.3}%)`,
                        opacity: 0.3 + value / 100 * 0.7,
                      }}
                      title={`${value}% capacity`}
                    />
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-center gap-1 mt-2">
              <span className="w-8" />
              <div className="flex justify-between flex-1 text-[10px] text-muted-foreground">
                <span>06:00</span>
                <span>09:00</span>
                <span>12:00</span>
                <span>15:00</span>
                <span>18:00</span>
                <span>21:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
