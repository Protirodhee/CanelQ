import { Package, Scale, Clock, Hash } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface BatchInfoCardProps {
  batchId: string;
  weight: number;
  timestamp: Date;
  className?: string;
}

export function BatchInfoCard({ batchId, weight, timestamp, className }: BatchInfoCardProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
          Current Batch
        </h3>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-xs text-cyan-400 uppercase tracking-wider">Processing</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Batch ID */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <Hash className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Batch ID</p>
            <p className="text-lg font-mono font-bold text-foreground">{batchId}</p>
          </div>
        </div>

        {/* Weight */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Cane Weight</p>
            <p className="text-lg font-mono font-bold text-foreground">
              {weight.toFixed(0)} <span className="text-sm text-muted-foreground">kg</span>
            </p>
          </div>
        </div>

        {/* Timestamp */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Received At</p>
            <p className="text-sm font-mono text-foreground">
              {timestamp.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Visual Separator */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Queued for NIR analysis
          </span>
        </div>
      </div>
    </div>
  );
}
