import { cn } from '@/react-app/lib/utils';

interface QualityGaugeProps {
  polPercentage: number;
  confidence: number;
  qualityGrade: 'High' | 'Medium' | 'Low';
  className?: string;
}

const gradeConfig = {
  High: { color: 'text-emerald-400', bg: 'bg-emerald-500', glow: 'shadow-emerald-500/50' },
  Medium: { color: 'text-amber-400', bg: 'bg-amber-500', glow: 'shadow-amber-500/50' },
  Low: { color: 'text-red-400', bg: 'bg-red-500', glow: 'shadow-red-500/50' },
};

export function QualityGauge({ polPercentage, confidence, qualityGrade, className }: QualityGaugeProps) {
  const config = gradeConfig[qualityGrade];
  
  // Calculate gauge angle (0-180 degrees, mapping 8-18 Pol to 0-180)
  const angle = Math.min(180, Math.max(0, ((polPercentage - 8) / 10) * 180));

  return (
    <div className={cn('relative rounded-lg border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
          Pol % Analysis
        </h3>
        <div className={cn(
          'px-2 py-1 rounded text-xs font-bold uppercase',
          config.bg,
          'text-white shadow-lg',
          config.glow
        )}>
          {qualityGrade}
        </div>
      </div>

      {/* Gauge */}
      <div className="relative flex items-center justify-center">
        <svg className="w-48 h-28" viewBox="0 0 200 110">
          {/* Background Arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="hsl(215 28% 25%)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          
          {/* Low Range (Red) */}
          <path
            d="M 20 100 A 80 80 0 0 1 60 35"
            fill="none"
            stroke="hsl(0 84% 60%)"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />
          
          {/* Medium Range (Yellow) */}
          <path
            d="M 60 35 A 80 80 0 0 1 140 35"
            fill="none"
            stroke="hsl(45 93% 47%)"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />
          
          {/* High Range (Green) */}
          <path
            d="M 140 35 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="hsl(142 76% 36%)"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Needle */}
          <g transform={`rotate(${angle - 90}, 100, 100)`}>
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="30"
              stroke="hsl(187 100% 42%)"
              strokeWidth="3"
              strokeLinecap="round"
              className="drop-shadow-lg"
            />
            <circle cx="100" cy="100" r="8" fill="hsl(187 100% 42%)" className="drop-shadow-lg" />
            <circle cx="100" cy="100" r="4" fill="hsl(222 47% 11%)" />
          </g>

          {/* Scale Labels */}
          <text x="15" y="105" className="fill-muted-foreground text-[10px]">8%</text>
          <text x="95" y="20" className="fill-muted-foreground text-[10px]">13%</text>
          <text x="175" y="105" className="fill-muted-foreground text-[10px]">18%</text>
        </svg>
      </div>

      {/* Value Display */}
      <div className="text-center -mt-2">
        <div className={cn('text-4xl font-bold tabular-nums', config.color)}>
          {polPercentage.toFixed(2)}
          <span className="text-lg text-muted-foreground ml-1">%</span>
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          Predicted Pol Percentage
        </div>
      </div>

      {/* Confidence Bar */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-muted-foreground">AI Confidence</span>
          <span className="text-cyan-400 font-mono">{confidence.toFixed(1)}%</span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </div>
  );
}
