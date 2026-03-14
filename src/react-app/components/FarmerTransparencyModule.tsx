import { useState } from 'react';
import { User, Scale, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface FarmerModuleProps {
  className?: string;
}

interface FarmerResult {
  farmerId: string;
  weight: number;
  batchId: string;
  polPercentage: number;
  qualityGrade: 'High' | 'Medium' | 'Low';
  estimatedRecovery: number;
  smsPreview: string;
}

export function FarmerTransparencyModule({ className }: FarmerModuleProps) {
  const [farmerId, setFarmerId] = useState('');
  const [caneWeight, setCaneWeight] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<FarmerResult | null>(null);

  const generateBatchId = () => {
    const prefix = 'CIQ';
    const date = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const seq = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    return `${prefix}-${date}-${seq}`;
  };

  const handleAnalyze = () => {
    if (!farmerId || !caneWeight) return;
    
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      const weight = parseFloat(caneWeight);
      const polPercentage = 10 + Math.random() * 6;
      const qualityGrade: 'High' | 'Medium' | 'Low' = 
        polPercentage >= 13 ? 'High' : polPercentage >= 11 ? 'Medium' : 'Low';
      const estimatedRecovery = polPercentage * 0.82;
      const batchId = generateBatchId();
      
      const smsPreview = `Your cane batch has been analyzed by CaneIQ.
Pol: ${polPercentage.toFixed(1)}%
Weight: ${weight.toFixed(0)} kg
Quality Grade: ${qualityGrade}
Data recorded for mill processing.`;

      setResult({
        farmerId,
        weight,
        batchId,
        polPercentage,
        qualityGrade,
        estimatedRecovery,
        smsPreview,
      });
      setIsProcessing(false);
    }, 1500);
  };

  const handleReset = () => {
    setFarmerId('');
    setCaneWeight('');
    setResult(null);
  };

  return (
    <div className={cn('rounded-lg border border-border bg-card', className)}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-emerald-950/30 to-transparent">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/20">
            <User className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
              Farmer Transparency Module
            </h3>
            <p className="text-xs text-muted-foreground">Cane analysis & notifications</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {!result ? (
          <>
            {/* Input Form */}
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">
                  Farmer ID
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={farmerId}
                    onChange={(e) => setFarmerId(e.target.value)}
                    placeholder="Enter farmer ID"
                    className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">
                  Cane Weight (kg)
                </label>
                <div className="relative">
                  <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={caneWeight}
                    onChange={(e) => setCaneWeight(e.target.value)}
                    placeholder="Enter weight in kg"
                    className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  />
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!farmerId || !caneWeight || isProcessing}
                className={cn(
                  'w-full py-3 rounded-lg font-medium text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2',
                  farmerId && caneWeight && !isProcessing
                    ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white hover:from-cyan-500 hover:to-cyan-400 shadow-lg shadow-cyan-500/30'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                )}
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Analyze Cane
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Results Display */}
            <div className="space-y-4">
              {/* Success Header */}
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Analysis Complete</span>
              </div>

              {/* Result Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-muted/30 rounded-lg border border-border/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Batch ID</p>
                  <p className="font-mono text-sm text-foreground">{result.batchId}</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg border border-border/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Weight</p>
                  <p className="font-mono text-sm text-foreground">{result.weight.toFixed(0)} kg</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg border border-border/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Pol %</p>
                  <p className={cn(
                    'font-mono text-lg font-bold',
                    result.qualityGrade === 'High' ? 'text-emerald-400' :
                    result.qualityGrade === 'Medium' ? 'text-amber-400' : 'text-red-400'
                  )}>
                    {result.polPercentage.toFixed(1)}%
                  </p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg border border-border/50">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Quality</p>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'text-lg',
                      result.qualityGrade === 'High' ? 'text-emerald-400' :
                      result.qualityGrade === 'Medium' ? 'text-amber-400' : 'text-red-400'
                    )}>
                      {result.qualityGrade === 'High' ? '🟢' : result.qualityGrade === 'Medium' ? '🟡' : '🔴'}
                    </span>
                    <span className="text-sm font-medium text-foreground">{result.qualityGrade}</span>
                  </div>
                </div>
              </div>

              {/* SMS Preview */}
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">SMS Notification Preview</span>
                </div>
                <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
                  {result.smsPreview}
                </pre>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors"
              >
                Analyze Another Batch
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
