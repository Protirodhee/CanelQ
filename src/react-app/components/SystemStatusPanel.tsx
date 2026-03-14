import { Wifi, Cpu, Database, Radio, Cog } from 'lucide-react';
import { StatusIndicator } from './StatusIndicator';
import { cn } from '@/react-app/lib/utils';

interface SystemStatusPanelProps {
  status: {
    nirSensor: 'online' | 'offline' | 'warning';
    edgeAI: 'online' | 'offline' | 'processing';
    dataConnectivity: 'online' | 'offline' | 'warning';
    conveyor: 'running' | 'stopped' | 'warning';
    dataStorage: 'online' | 'offline' | 'warning';
  };
  className?: string;
}

const systemComponents = [
  { key: 'nirSensor', label: 'NIR Sensor', icon: Radio },
  { key: 'edgeAI', label: 'Edge AI Unit', icon: Cpu },
  { key: 'dataConnectivity', label: 'Data Link', icon: Wifi },
  { key: 'conveyor', label: 'Conveyor', icon: Cog },
  { key: 'dataStorage', label: 'Data Storage', icon: Database },
] as const;

export function SystemStatusPanel({ status, className }: SystemStatusPanelProps) {
  const allOnline = Object.values(status).every(
    s => s === 'online' || s === 'running' || s === 'processing'
  );

  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
          System Status
        </h3>
        <div className={cn(
          'px-2 py-1 rounded text-xs font-bold uppercase',
          allOnline
            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
        )}>
          {allOnline ? 'All Systems Normal' : 'Attention Required'}
        </div>
      </div>

      <div className="space-y-3">
        {systemComponents.map(({ key, label, icon: Icon }) => {
          const componentStatus = status[key];
          return (
            <div
              key={key}
              className="flex items-center justify-between p-2 rounded-md bg-muted/30 border border-border/50"
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  'p-1.5 rounded',
                  componentStatus === 'offline' || componentStatus === 'stopped'
                    ? 'bg-red-500/20 text-red-400'
                    : componentStatus === 'warning'
                    ? 'bg-amber-500/20 text-amber-400'
                    : componentStatus === 'processing'
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'bg-emerald-500/20 text-emerald-400'
                )}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm text-foreground">{label}</span>
              </div>
              <StatusIndicator status={componentStatus} label="" size="sm" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
