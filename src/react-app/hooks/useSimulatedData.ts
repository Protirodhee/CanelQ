import { useState, useEffect, useCallback } from 'react';

export interface SensorData {
  polPercentage: number;
  confidence: number;
  caneWeight: number;
  batchId: string;
  timestamp: Date;
  qualityGrade: 'High' | 'Medium' | 'Low';
  nirReading: number[];
  throughput: number;
}

export interface SystemStatus {
  nirSensor: 'online' | 'offline' | 'warning';
  edgeAI: 'online' | 'offline' | 'processing';
  dataConnectivity: 'online' | 'offline' | 'warning';
  conveyor: 'running' | 'stopped' | 'warning';
  dataStorage: 'online' | 'offline' | 'warning';
}

export interface HistoricalDataPoint {
  time: string;
  polPercentage: number;
  throughput: number;
  qualityScore: number;
}

const generateBatchId = () => {
  const prefix = 'CIQ';
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const seq = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `${prefix}-${date}-${seq}`;
};

const generateNIRReading = () => {
  // Simulate NIR spectral data (simplified wavelength readings)
  return Array.from({ length: 10 }, () => 
    Math.random() * 0.5 + 0.3 + (Math.random() - 0.5) * 0.1
  );
};

const calculatePolFromNIR = (nirReadings: number[]): number => {
  // Simulated ML regression - weighted average with noise
  const weights = [0.08, 0.12, 0.15, 0.18, 0.14, 0.11, 0.09, 0.06, 0.04, 0.03];
  const baseValue = nirReadings.reduce((sum, val, i) => sum + val * weights[i], 0);
  const pol = 10 + baseValue * 8 + (Math.random() - 0.5) * 0.5;
  return Math.min(18, Math.max(8, pol));
};

const getQualityGrade = (pol: number): 'High' | 'Medium' | 'Low' => {
  if (pol >= 13) return 'High';
  if (pol >= 11) return 'Medium';
  return 'Low';
};

export const useSimulatedData = () => {
  const [sensorData, setSensorData] = useState<SensorData>(() => {
    const nirReading = generateNIRReading();
    const polPercentage = calculatePolFromNIR(nirReading);
    return {
      polPercentage,
      confidence: 94 + Math.random() * 5,
      caneWeight: 2000 + Math.random() * 1000,
      batchId: generateBatchId(),
      timestamp: new Date(),
      qualityGrade: getQualityGrade(polPercentage),
      nirReading,
      throughput: 45 + Math.random() * 15,
    };
  });

  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    nirSensor: 'online',
    edgeAI: 'online',
    dataConnectivity: 'online',
    conveyor: 'running',
    dataStorage: 'online',
  });

  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>(() => {
    const data: HistoricalDataPoint[] = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000);
      const pol = 10 + Math.random() * 6;
      data.push({
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        polPercentage: pol,
        throughput: 40 + Math.random() * 20,
        qualityScore: pol >= 13 ? 100 : pol >= 11 ? 70 : 40,
      });
    }
    return data;
  });

  const [dailyStats] = useState({
    totalCaneProcessed: 45000 + Math.random() * 10000,
    averagePol: 12.5 + Math.random() * 2,
    sugarRecovery: 10.5 + Math.random() * 1.5,
    highQualityBatches: 65 + Math.floor(Math.random() * 20),
    lowQualityBatches: 15 + Math.floor(Math.random() * 10),
    millEfficiency: 85 + Math.random() * 10,
  });

  const updateSensorData = useCallback(() => {
    const nirReading = generateNIRReading();
    const polPercentage = calculatePolFromNIR(nirReading);
    
    setSensorData({
      polPercentage,
      confidence: 92 + Math.random() * 7,
      caneWeight: 2000 + Math.random() * 1000,
      batchId: Math.random() > 0.3 ? generateBatchId() : sensorData.batchId,
      timestamp: new Date(),
      qualityGrade: getQualityGrade(polPercentage),
      nirReading,
      throughput: 45 + Math.random() * 15,
    });

    // Update historical data
    setHistoricalData(prev => {
      const newData = [...prev.slice(1)];
      newData.push({
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        polPercentage,
        throughput: 40 + Math.random() * 20,
        qualityScore: polPercentage >= 13 ? 100 : polPercentage >= 11 ? 70 : 40,
      });
      return newData;
    });

    // Occasionally update system status for realism
    if (Math.random() > 0.95) {
      setSystemStatus(prev => ({
        ...prev,
        edgeAI: Math.random() > 0.5 ? 'processing' : 'online',
      }));
    }
  }, [sensorData.batchId]);

  useEffect(() => {
    const interval = setInterval(updateSensorData, 2000);
    return () => clearInterval(interval);
  }, [updateSensorData]);

  return {
    sensorData,
    systemStatus,
    historicalData,
    dailyStats,
  };
};
