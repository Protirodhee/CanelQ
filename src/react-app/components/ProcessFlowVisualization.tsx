import { ArrowDown, Bell, Radio, Cpu, Monitor, HardDrive } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface ProcessFlowProps {
  className?: string;
}

const flowSteps = [
  { id: 1, label: 'Cane Conveyor', icon: Monitor, color: 'amber' },
  { id: 2, label: 'NIR Sensor', icon: Radio, color: 'cyan' },
  { id: 3, label: 'Edge AI Processing', icon: Cpu, color: 'purple' },
  { id: 4, label: 'Control Room Dashboard', icon: Monitor, color: 'cyan' },
  { id: 5, label: 'Data Storage', icon: HardDrive, color: 'emerald' },
  { id: 6, label: 'Farmer Notification', icon: Bell, color: 'amber' },
];

const colorClasses = {
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    text: 'text-amber-400',
    glow: 'shadow-amber-500/30',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    text: 'text-cyan-400',
    glow: 'shadow-cyan-500/30',
  },
  purple: {
    bg: 'bg-purple-500/20',
    border: 'border-purple-500/50',
    text: 'text-purple-400',
    glow: 'shadow-purple-500/30',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    text: 'text-emerald-400',
    glow: 'shadow-emerald-500/30',
  },
};

export function ProcessFlowVisualization({ className }: ProcessFlowProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-4', className)}>
      <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-6">
        System Architecture Flow
      </h3>
      
      <div className="flex flex-col items-center gap-2">
        {flowSteps.map((step, index) => {
          const colors = colorClasses[step.color as keyof typeof colorClasses];
          const Icon = step.icon;
          
          return (
            <div key={step.id} className="w-full flex flex-col items-center">
              {/* Step Box */}
              <div
                className={cn(
                  'w-full max-w-xs p-3 rounded-lg border flex items-center gap-3 transition-all hover:scale-105',
                  colors.bg,
                  colors.border,
                  'shadow-lg',
                  colors.glow
                )}
              >
                <div className={cn('p-2 rounded-lg', colors.bg)}>
                  <Icon className={cn('w-5 h-5', colors.text)} />
                </div>
                <div className="flex-1">
                  <p className={cn('text-sm font-medium', colors.text)}>{step.label}</p>
                  <p className="text-xs text-muted-foreground">Step {step.id}</p>
                </div>
                <div className={cn('w-2 h-2 rounded-full animate-pulse', colors.text.replace('text-', 'bg-'))} />
              </div>
              
              {/* Arrow */}
              {index < flowSteps.length - 1 && (
                <div className="py-2 flex flex-col items-center">
                  <div className="w-0.5 h-4 bg-gradient-to-b from-cyan-500/50 to-cyan-500/20" />
                  <ArrowDown className="w-4 h-4 text-cyan-500/50 animate-bounce" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Data Flow Indicator */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Data Flow Status</span>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-3 bg-cyan-500 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
            <span className="text-cyan-400 font-mono">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
