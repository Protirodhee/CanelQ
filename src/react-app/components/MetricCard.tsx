import { cn } from '@/react-app/lib/utils';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  variant?: 'default' | 'highlight' | 'warning' | 'success';
  className?: string;
}

const variantStyles = {
  default: 'border-border bg-card',
  highlight: 'border-cyan-500/50 bg-gradient-to-br from-card to-cyan-950/20',
  warning: 'border-amber-500/50 bg-gradient-to-br from-card to-amber-950/20',
  success: 'border-emerald-500/50 bg-gradient-to-br from-card to-emerald-950/20',
};

export function MetricCard({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  trendValue,
  variant = 'default',
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg border p-4',
        variantStyles[variant],
        variant === 'highlight' && 'animate-pulse-glow',
        className
      )}
    >
      {/* Scan line effect for highlight variant */}
      {variant === 'highlight' && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-line" />
        </div>
      )}

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
            {title}
          </p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground tabular-nums">
              {typeof value === 'number' ? value.toFixed(1) : value}
            </span>
            {unit && (
              <span className="text-sm text-muted-foreground">{unit}</span>
            )}
          </div>
          {trend && trendValue && (
            <div className="mt-1 flex items-center gap-1">
              <span
                className={cn(
                  'text-xs font-medium',
                  trend === 'up' && 'text-emerald-400',
                  trend === 'down' && 'text-red-400',
                  trend === 'stable' && 'text-muted-foreground'
                )}
              >
                {trend === 'up' && '↑'}
                {trend === 'down' && '↓'}
                {trend === 'stable' && '→'}
                {trendValue}
              </span>
            </div>
          )}
        </div>
        <div
          className={cn(
            'rounded-lg p-2',
            variant === 'highlight' && 'bg-cyan-500/20 text-cyan-400',
            variant === 'warning' && 'bg-amber-500/20 text-amber-400',
            variant === 'success' && 'bg-emerald-500/20 text-emerald-400',
            variant === 'default' && 'bg-muted text-muted-foreground'
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
