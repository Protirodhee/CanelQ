import { Activity, Bell, Settings, Cpu } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className={cn('border-b border-border bg-card/80 backdrop-blur-sm', className)}>
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-card animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">
                CaneIQ
              </h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Edge AI Cane Intelligence
              </p>
            </div>
          </div>
          
          {/* Live Indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
            <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Live</span>
          </div>
        </div>

        {/* Center - System Status */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="uppercase tracking-wider">Control Room</span>
            <span className="text-cyan-400 font-mono">CR-01</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="uppercase tracking-wider">Mill Unit</span>
            <span className="text-cyan-400 font-mono">MU-A4</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="uppercase tracking-wider">Season</span>
            <span className="text-cyan-400 font-mono">2024-25</span>
          </div>
        </div>

        {/* Right - Time & Actions */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-lg font-mono font-bold text-cyan-400 tabular-nums">
              {currentTime}
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
              {currentDate}
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
            </button>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
