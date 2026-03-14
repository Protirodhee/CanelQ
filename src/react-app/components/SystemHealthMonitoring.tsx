import { Wifi, Cpu, Database, Radio, Cog, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface SystemHealthProps {
  status: {
    nirSensor: 'online' | 'offline' | 'warning';
    edgeAI: 'online' | 'offline' | 'processing';
    dataConnectivity: 'online' | 'offline' | 'warning';
    conveyor: 'running' | 'stopped' | 'warning';
    dataStorage: 'online' | 'offline' | 'warning';
  };
  className?: string;
}

interface ComponentHealth {
  key: string;
  label: string;
  icon: typeof Radio;
  status: string;
  uptime: string;
  lastCheck: string;
  metrics: { label: string; value: string }[];
}

export function SystemHealthMonitoring({ status, className }: SystemHealthProps) {
  const components: ComponentHealth[] = [
    {
      key: 'nirSensor',
      label: 'NIR Sensor Array',
      icon: Radio,
      status: status.nirSensor,
      uptime: '99.7%',
      lastCheck: '2s ago',
      metrics: [
        { label: 'Temperature', value: '42°C' },
        { label: 'Signal Strength', value: '98%' },
        { label: 'Calibration', value: 'Valid' },
      ],
    },
    {
      key: 'edgeAI',
      label: 'Edge AI Processing Unit',
      icon: Cpu,
      status: status.edgeAI,
      uptime: '99.9%',
      lastCheck: '1s ago',
      metrics: [
        { label: 'CPU Load', value: '34%' },
        { label: 'Memory', value: '2.1GB' },
        { label: 'Inference Time', value: '12ms' },
      ],
    },
    {
      key: 'dataConnectivity',
      label: 'Network Connectivity',
      icon: Wifi,
      status: status.dataConnectivity,
      uptime: '99.5%',
      lastCheck: '3s ago',
      metrics: [
        { label: 'Latency', value: '8ms' },
        { label: 'Bandwidth', value: '45Mbps' },
        { label: 'Packets Lost', value: '0.01%' },
      ],
    },
    {
      key: 'conveyor',
      label: 'Conveyor System',
      icon: Cog,
      status: status.conveyor,
      uptime: '98.2%',
      lastCheck: '1s ago',
      metrics: [
        { label: 'Speed', value: '2.4 m/s' },
        { label: 'Motor Temp', value: '58°C' },
        { label: 'Load', value: '72%' },
      ],
    },
    {
      key: 'dataStorage',
      label: 'Data Storage System',
      icon: Database,
      status: status.dataStorage,
      uptime: '99.99%',
      lastCheck: '5s ago',
      metrics: [
        { label: 'Used', value: '847GB' },
        { label: 'Free', value: '153GB' },
        { label: 'Write Speed', value: '120MB/s' },
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
      case 'running':
        return { bg: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500/30' };
      case 'processing':
        return { bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500/30' };
      case 'warning':
        return { bg: 'bg-amber-500', text: 'text-amber-400', border: 'border-amber-500/30' };
      default:
        return { bg: 'bg-red-500', text: 'text-red-400', border: 'border-red-500/30' };
    }
  };

  const alerts = components.filter(c => c.status === 'offline' || c.status === 'stopped' || c.status === 'warning');

  return (
    <div className={cn('rounded-lg border border-border bg-card', className)}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-cyan-950/30 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/20">
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
                System Health Monitor
              </h3>
              <p className="text-xs text-muted-foreground">Real-time diagnostics</p>
            </div>
          </div>
          <div className={cn(
            'px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider flex items-center gap-2',
            alerts.length === 0 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          )}>
            {alerts.length === 0 ? (
              <>
                <CheckCircle className="w-3 h-3" />
                All Systems Operational
              </>
            ) : (
              <>
                <AlertTriangle className="w-3 h-3" />
                {alerts.length} Alert{alerts.length > 1 ? 's' : ''}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <div className="p-4 bg-amber-950/20 border-b border-amber-500/20">
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.key}
                className="flex items-center gap-3 p-2 rounded-lg bg-amber-950/30 border border-amber-500/30"
              >
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-amber-200">
                  {alert.label} - {alert.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Components Grid */}
      <div className="p-4 space-y-3">
        {components.map((component) => {
          const colors = getStatusColor(component.status);
          const Icon = component.icon;
          
          return (
            <div
              key={component.key}
              className={cn(
                'p-4 rounded-lg border bg-muted/20',
                colors.border
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={cn('p-2 rounded-lg', colors.bg + '/20')}>
                    <Icon className={cn('w-5 h-5', colors.text)} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{component.label}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className={cn('w-2 h-2 rounded-full animate-pulse', colors.bg)} />
                      <span className={cn('text-xs uppercase tracking-wider', colors.text)}>
                        {component.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Uptime</p>
                  <p className="text-sm font-mono text-foreground">{component.uptime}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                {component.metrics.map((metric, idx) => (
                  <div key={idx} className="p-2 bg-muted/30 rounded text-center">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {metric.label}
                    </p>
                    <p className="text-xs font-mono text-foreground">{metric.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center gap-1 mt-2 text-[10px] text-muted-foreground">
                <Clock className="w-3 h-3" />
                Last checked: {component.lastCheck}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
