import { cn } from '@/react-app/lib/utils';

interface ConveyorAnimationProps {
  isRunning: boolean;
  className?: string;
}

export function ConveyorAnimation({ isRunning, className }: ConveyorAnimationProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-lg border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
          Conveyor Status
        </h3>
        <div className="flex items-center gap-2">
          <div className={cn(
            'w-2 h-2 rounded-full',
            isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'
          )} />
          <span className={cn(
            'text-xs font-medium uppercase',
            isRunning ? 'text-emerald-400' : 'text-red-400'
          )}>
            {isRunning ? 'Active' : 'Stopped'}
          </span>
        </div>
      </div>

      {/* Conveyor Belt Visual */}
      <div className="relative h-16 bg-gradient-to-b from-slate-800 to-slate-900 rounded-md overflow-hidden border border-slate-700">
        {/* Belt Track */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-gradient-to-b from-slate-700 to-slate-800 border-y border-slate-600">
          {/* Belt Segments */}
          <div className={cn(
            'flex h-full',
            isRunning && 'animate-conveyor'
          )} style={{ width: '200%' }}>
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-8 h-full border-r border-slate-600/50 flex items-center justify-center"
              >
                <div className="w-1 h-4 bg-slate-500 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Cane Blocks on Belt */}
        {isRunning && (
          <>
            <div className="absolute top-1/2 -translate-y-1/2 left-[10%] w-10 h-5 bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm border border-amber-500/50 animate-conveyor" style={{ animationDelay: '0s' }} />
            <div className="absolute top-1/2 -translate-y-1/2 left-[35%] w-12 h-5 bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm border border-amber-500/50 animate-conveyor" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-1/2 -translate-y-1/2 left-[60%] w-8 h-5 bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm border border-amber-500/50 animate-conveyor" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 -translate-y-1/2 left-[85%] w-11 h-5 bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm border border-amber-500/50 animate-conveyor" style={{ animationDelay: '1.5s' }} />
          </>
        )}

        {/* Belt Rollers */}
        <div className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-10 bg-gradient-to-r from-slate-500 to-slate-600 rounded-full border border-slate-400" />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-10 bg-gradient-to-r from-slate-500 to-slate-600 rounded-full border border-slate-400" />
      </div>

      {/* Speed Indicator */}
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>Belt Speed</span>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full transition-all duration-500',
                isRunning ? 'w-3/4' : 'w-0'
              )}
            />
          </div>
          <span className="text-cyan-400 font-mono">{isRunning ? '2.4' : '0.0'} m/s</span>
        </div>
      </div>
    </div>
  );
}
