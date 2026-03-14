import { cn } from '@/react-app/lib/utils';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'warning' | 'running' | 'stopped' | 'processing';
  label: string;
  size?: 'sm' | 'md' | 'lg';
  showPulse?: boolean;
}

const statusConfig = {
  online: { color: 'bg-emerald-500', glow: 'glow-green', text: 'ONLINE' },
  running: { color: 'bg-emerald-500', glow: 'glow-green', text: 'RUNNING' },
  offline: { color: 'bg-red-500', glow: 'glow-red', text: 'OFFLINE' },
  stopped: { color: 'bg-red-500', glow: 'glow-red', text: 'STOPPED' },
  warning: { color: 'bg-amber-500', glow: 'glow-yellow', text: 'WARNING' },
  processing: { color: 'bg-cyan-500', glow: 'glow-cyan', text: 'PROCESSING' },
};

const sizeConfig = {
  sm: { dot: 'w-2 h-2', text: 'text-xs' },
  md: { dot: 'w-3 h-3', text: 'text-sm' },
  lg: { dot: 'w-4 h-4', text: 'text-base' },
};

export function StatusIndicator({ status, label, size = 'md', showPulse = true }: StatusIndicatorProps) {
  const config = statusConfig[status];
  const sizeStyles = sizeConfig[size];

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div
          className={cn(
            'rounded-full',
            sizeStyles.dot,
            config.color,
            showPulse && status !== 'offline' && status !== 'stopped' && 'animate-pulse'
          )}
        />
        {showPulse && (status === 'online' || status === 'running' || status === 'processing') && (
          <div
            className={cn(
              'absolute inset-0 rounded-full opacity-50',
              config.color,
              'animate-ping'
            )}
          />
        )}
      </div>
      <div className="flex flex-col">
        <span className={cn('font-medium text-foreground', sizeStyles.text)}>{label}</span>
        <span className={cn('text-muted-foreground uppercase tracking-wider', sizeStyles.text === 'text-base' ? 'text-xs' : 'text-[10px]')}>
          {config.text}
        </span>
      </div>
    </div>
  );
}
