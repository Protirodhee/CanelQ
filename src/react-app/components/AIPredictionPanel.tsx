import { Brain, Sparkles, AlertTriangle, Lightbulb, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface AIPredictionPanelProps {
  currentPol: number;
  confidence?: number;
  qualityGrade: 'High' | 'Medium' | 'Low';
  historicalData: { polPercentage: number }[];
  className?: string;
}

interface Alert {
  type: 'warning' | 'info' | 'success';
  message: string;
  icon: typeof AlertTriangle;
}

interface Suggestion {
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
}

export function AIPredictionPanel({
  currentPol,
  qualityGrade,
  historicalData,
  className,
}: AIPredictionPanelProps) {
  // Calculate predictions based on historical data
  const recentData = historicalData.slice(-10);
  const avgPol = recentData.reduce((sum, d) => sum + d.polPercentage, 0) / recentData.length;
  const trend = currentPol > avgPol ? 'up' : currentPol < avgPol ? 'down' : 'stable';
  
  // Predicted values
  const predictedRecovery = (avgPol * 0.82 + Math.random() * 0.5).toFixed(1);
  const predictedEfficiency = (85 + Math.random() * 12).toFixed(1);
  const trendPrediction = trend === 'up' ? 'Improving' : trend === 'down' ? 'Declining' : 'Stable';

  // Generate alerts based on current conditions
  const alerts: Alert[] = [];
  if (qualityGrade === 'Low') {
    alerts.push({
      type: 'warning',
      message: 'Low sugar cane detected - consider batch segregation',
      icon: AlertTriangle,
    });
  }
  if (trend === 'down' && currentPol < 12) {
    alerts.push({
      type: 'warning',
      message: 'Quality drop predicted in next 2 hours',
      icon: TrendingDown,
    });
  }
  if (qualityGrade === 'High' && trend === 'up') {
    alerts.push({
      type: 'success',
      message: 'High recovery opportunity - optimize processing',
      icon: TrendingUp,
    });
  }
  if (alerts.length === 0) {
    alerts.push({
      type: 'info',
      message: 'System operating within normal parameters',
      icon: Sparkles,
    });
  }

  // Generate optimization suggestions
  const suggestions: Suggestion[] = [];
  if (currentPol < 11) {
    suggestions.push({
      title: 'Segregate Low Quality Batches',
      description: 'Route current batch to secondary processing line',
      impact: 'high',
    });
  }
  if (trend === 'down') {
    suggestions.push({
      title: 'Adjust Milling Pressure',
      description: 'Increase pressure by 5-8% to improve extraction',
      impact: 'medium',
    });
  }
  if (currentPol > 14) {
    suggestions.push({
      title: 'Optimize Boiling Parameters',
      description: 'Reduce boiling time by 3 minutes for high-sugar batch',
      impact: 'medium',
    });
  }
  if (suggestions.length === 0) {
    suggestions.push({
      title: 'Maintain Current Settings',
      description: 'Current parameters are optimal for this batch quality',
      impact: 'low',
    });
  }

  return (
    <div className={cn('rounded-lg border border-border bg-card', className)}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-purple-950/30 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/20">
              <Brain className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
                AI Prediction Engine
              </h3>
              <p className="text-xs text-muted-foreground">Real-time forecasting</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-xs text-purple-400 uppercase tracking-wider">Active</span>
          </div>
        </div>
      </div>

      {/* Predictions Grid */}
      <div className="p-4 grid grid-cols-3 gap-4 border-b border-border">
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Est. Recovery
          </p>
          <p className="text-2xl font-bold text-cyan-400 font-mono">{predictedRecovery}%</p>
        </div>
        <div className="text-center border-x border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Mill Efficiency
          </p>
          <p className="text-2xl font-bold text-emerald-400 font-mono">{predictedEfficiency}%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Quality Trend
          </p>
          <div className="flex items-center justify-center gap-1">
            {trend === 'up' && <TrendingUp className="w-5 h-5 text-emerald-400" />}
            {trend === 'down' && <TrendingDown className="w-5 h-5 text-red-400" />}
            {trend === 'stable' && <Minus className="w-5 h-5 text-amber-400" />}
            <span className={cn(
              'text-lg font-bold',
              trend === 'up' && 'text-emerald-400',
              trend === 'down' && 'text-red-400',
              trend === 'stable' && 'text-amber-400'
            )}>
              {trendPrediction}
            </span>
          </div>
        </div>
      </div>

      {/* Smart Alerts */}
      <div className="p-4 border-b border-border">
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
          AI Smart Alerts
        </h4>
        <div className="space-y-2">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className={cn(
                'flex items-center gap-3 p-2 rounded-lg border',
                alert.type === 'warning' && 'bg-amber-950/30 border-amber-500/30',
                alert.type === 'success' && 'bg-emerald-950/30 border-emerald-500/30',
                alert.type === 'info' && 'bg-cyan-950/30 border-cyan-500/30'
              )}
            >
              <alert.icon className={cn(
                'w-4 h-4 flex-shrink-0',
                alert.type === 'warning' && 'text-amber-400',
                alert.type === 'success' && 'text-emerald-400',
                alert.type === 'info' && 'text-cyan-400'
              )} />
              <span className="text-sm text-foreground">{alert.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Optimization Suggestions */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Recovery Optimization Suggestions
          </h4>
        </div>
        <div className="space-y-2">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="p-3 rounded-lg bg-muted/30 border border-border/50"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">{suggestion.title}</span>
                <span className={cn(
                  'text-[10px] px-1.5 py-0.5 rounded uppercase tracking-wider',
                  suggestion.impact === 'high' && 'bg-emerald-500/20 text-emerald-400',
                  suggestion.impact === 'medium' && 'bg-amber-500/20 text-amber-400',
                  suggestion.impact === 'low' && 'bg-muted text-muted-foreground'
                )}>
                  {suggestion.impact} impact
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{suggestion.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
