import { useState } from 'react';
import { 
  Activity, TrendingUp, Droplets, Gauge, Zap, 
  LayoutDashboard, Brain, Users, Cpu, History, GitBranch, BarChart3 
} from 'lucide-react';
import { Header } from '@/react-app/components/Header';
import { MetricCard } from '@/react-app/components/MetricCard';
import { StatusIndicator } from '@/react-app/components/StatusIndicator';
import { ConveyorAnimation } from '@/react-app/components/ConveyorAnimation';
import { QualityGauge } from '@/react-app/components/QualityGauge';
import { SystemStatusPanel } from '@/react-app/components/SystemStatusPanel';
import { BatchInfoCard } from '@/react-app/components/BatchInfoCard';
import { PolTrendChart, ThroughputChart, QualityDistributionChart } from '@/react-app/components/RealTimeCharts';
import { AIPredictionPanel } from '@/react-app/components/AIPredictionPanel';
import { FarmerTransparencyModule } from '@/react-app/components/FarmerTransparencyModule';
import { ProcessFlowVisualization } from '@/react-app/components/ProcessFlowVisualization';
import { SystemHealthMonitoring } from '@/react-app/components/SystemHealthMonitoring';
import { ControlRoomAnalytics } from '@/react-app/components/ControlRoomAnalytics';
import { HistoricalDataAnalytics } from '@/react-app/components/HistoricalDataAnalytics';
import { useSimulatedData } from '@/react-app/hooks/useSimulatedData';
import { cn } from '@/react-app/lib/utils';

type TabId = 'dashboard' | 'ai' | 'analytics' | 'farmer' | 'health' | 'history' | 'flow';

const tabs = [
  { id: 'dashboard' as TabId, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'ai' as TabId, label: 'AI Prediction', icon: Brain },
  { id: 'analytics' as TabId, label: 'Analytics', icon: BarChart3 },
  { id: 'farmer' as TabId, label: 'Farmer Module', icon: Users },
  { id: 'health' as TabId, label: 'System Health', icon: Cpu },
  { id: 'history' as TabId, label: 'Historical', icon: History },
  { id: 'flow' as TabId, label: 'Process Flow', icon: GitBranch },
];

export default function Dashboard() {
  const { sensorData, systemStatus, historicalData, dailyStats } = useSimulatedData();
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  

  return (
    <div className="min-h-screen bg-background industrial-grid">
      <Header />
      
      {/* Navigation Tabs */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="px-4 lg:px-6 overflow-x-auto">
          <div className="flex gap-1 py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap',
                    activeTab === tab.id
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <main className="p-4 lg:p-6">
        {/* Top Metrics Row - Always visible */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <MetricCard
            title="Cane Throughput"
            value={sensorData.throughput}
            unit="tons/hr"
            icon={Activity}
            trend="up"
            trendValue="+2.3%"
            variant="highlight"
          />
          <MetricCard
            title="Avg Pol %"
            value={dailyStats.averagePol}
            unit="%"
            icon={Droplets}
            trend={dailyStats.averagePol > 12.5 ? 'up' : 'down'}
            trendValue={dailyStats.averagePol > 12.5 ? '+0.4%' : '-0.2%'}
            variant={dailyStats.averagePol > 12.5 ? 'success' : 'warning'}
          />
          <MetricCard
            title="Sugar Recovery"
            value={dailyStats.sugarRecovery}
            unit="%"
            icon={TrendingUp}
            trend="up"
            trendValue="+0.8%"
            variant="success"
          />
          <MetricCard
            title="Mill Efficiency"
            value={dailyStats.millEfficiency}
            unit="%"
            icon={Gauge}
            trend="stable"
            trendValue="Optimal"
            variant="default"
          />
        </div>

        {/* Tab Content */}
        {activeTab === 'dashboard' && (
          <DashboardTab 
            sensorData={sensorData} 
            systemStatus={systemStatus} 
            historicalData={historicalData}
            dailyStats={dailyStats}
          />
        )}

        {activeTab === 'ai' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AIPredictionPanel
              currentPol={sensorData.polPercentage}
              confidence={sensorData.confidence}
              qualityGrade={sensorData.qualityGrade}
              historicalData={historicalData}
            />
            <div className="space-y-6">
              <QualityGauge
                polPercentage={sensorData.polPercentage}
                confidence={sensorData.confidence}
                qualityGrade={sensorData.qualityGrade}
              />
              <QualityDistributionChart data={historicalData} />
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <ControlRoomAnalytics dailyStats={dailyStats} />
        )}

        {activeTab === 'farmer' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FarmerTransparencyModule />
            <div className="space-y-6">
              <BatchInfoCard
                batchId={sensorData.batchId}
                weight={sensorData.caneWeight}
                timestamp={sensorData.timestamp}
              />
              <QualityDistributionChart data={historicalData} />
            </div>
          </div>
        )}

        {activeTab === 'health' && (
          <SystemHealthMonitoring status={systemStatus} />
        )}

        {activeTab === 'history' && (
          <HistoricalDataAnalytics />
        )}

        {activeTab === 'flow' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ProcessFlowVisualization />
            <SystemStatusPanel status={systemStatus} />
          </div>
        )}
      </main>
    </div>
  );
}

// Dashboard Tab Content Component
function DashboardTab({ sensorData, systemStatus, historicalData, dailyStats }: {
  sensorData: any;
  systemStatus: any;
  historicalData: any;
  dailyStats: any;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      {/* Left Column - Main Monitoring */}
      <div className="lg:col-span-8 space-y-4 lg:space-y-6">
        {/* Conveyor Status */}
        <ConveyorAnimation isRunning={systemStatus.conveyor === 'running'} />

        {/* Quality Analysis Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pol Gauge */}
          <QualityGauge
            polPercentage={sensorData.polPercentage}
            confidence={sensorData.confidence}
            qualityGrade={sensorData.qualityGrade}
          />

          {/* NIR Sensor Readings */}
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
                NIR Spectral Data
              </h3>
              <StatusIndicator status={systemStatus.nirSensor} label="" size="sm" />
            </div>

            {/* Simulated Spectral Graph */}
            <div className="h-32 flex items-end gap-1">
              {sensorData.nirReading.map((value: number, index: number) => (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t transition-all duration-300"
                  style={{ height: `${value * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
              <span>900nm</span>
              <span>1100nm</span>
              <span>1300nm</span>
              <span>1500nm</span>
              <span>1700nm</span>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-muted-foreground">Edge AI Processing</span>
              </div>
              <span className="text-xs text-cyan-400 font-mono">12ms latency</span>
            </div>
          </div>
        </div>

        {/* Real-Time Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PolTrendChart data={historicalData} />
          <ThroughputChart data={historicalData} />
        </div>

        {/* Quality Classification Banner */}
        <div className={`rounded-lg border p-4 flex items-center justify-between ${
          sensorData.qualityGrade === 'High'
            ? 'border-emerald-500/50 bg-gradient-to-r from-emerald-950/50 to-transparent'
            : sensorData.qualityGrade === 'Medium'
            ? 'border-amber-500/50 bg-gradient-to-r from-amber-950/50 to-transparent'
            : 'border-red-500/50 bg-gradient-to-r from-red-950/50 to-transparent'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
              sensorData.qualityGrade === 'High'
                ? 'bg-emerald-500/20'
                : sensorData.qualityGrade === 'Medium'
                ? 'bg-amber-500/20'
                : 'bg-red-500/20'
            }`}>
              {sensorData.qualityGrade === 'High' ? '🟢' : sensorData.qualityGrade === 'Medium' ? '🟡' : '🔴'}
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Quality Classification</p>
              <p className={`text-2xl font-bold ${
                sensorData.qualityGrade === 'High'
                  ? 'text-emerald-400'
                  : sensorData.qualityGrade === 'Medium'
                  ? 'text-amber-400'
                  : 'text-red-400'
              }`}>
                {sensorData.qualityGrade} Sugar Content
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Estimated Recovery</p>
            <p className="text-xl font-bold text-foreground font-mono">
              {(sensorData.polPercentage * 0.82).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Right Column - Status & Info */}
      <div className="lg:col-span-4 space-y-4 lg:space-y-6">
        {/* Current Batch */}
        <BatchInfoCard
          batchId={sensorData.batchId}
          weight={sensorData.caneWeight}
          timestamp={sensorData.timestamp}
        />

        {/* System Status */}
        <SystemStatusPanel status={systemStatus} />

        {/* Quality Distribution */}
        <QualityDistributionChart data={historicalData} />

        {/* Daily Summary */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
            Today's Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Processed</span>
              <span className="text-sm font-mono font-bold text-foreground">
                {(dailyStats.totalCaneProcessed / 1000).toFixed(1)}k kg
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">High Quality</span>
              <span className="text-sm font-mono text-emerald-400">
                {dailyStats.highQualityBatches} batches
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Low Quality</span>
              <span className="text-sm font-mono text-red-400">
                {dailyStats.lowQualityBatches} batches
              </span>
            </div>
            <div className="pt-3 border-t border-border">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Quality Ratio</span>
                <span className="text-sm font-mono text-cyan-400">
                  {((dailyStats.highQualityBatches / (dailyStats.highQualityBatches + dailyStats.lowQualityBatches)) * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
