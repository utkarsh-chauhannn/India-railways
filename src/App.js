import React, { useState, useEffect, useRef } from 'react';
import TrainCard from './components/TrainCard';
import TrackLayout from './components/TrackLayout';
import Timetable from './components/Timetable';
import PerformanceChart from './components/PerformanceChart';
import RecommendationCard from './components/RecommendationCard';
import SystemLogs from './components/SystemLogs';
import MetricsGrid from './components/MetricsGrid';
import { trainService } from './services/TrainService';
import { optimizationService } from './services/OptimizationService';
import { initialTrains, performanceData } from './data/mockTrains';

const App = () => {
  const [trains, setTrains] = useState(initialTrains);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [systemLogs, setSystemLogs] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeSection, setActiveSection] = useState('NCR-A');
  const [optimizationStatus, setOptimizationStatus] = useState('idle');
  const [recommendations, setRecommendations] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [metrics, setMetrics] = useState({
    throughput: 85,
    avgDelay: 12,
    onTime: 78,
    platformUtil: 92
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const addLog = (message, type = 'info') => {
    const newLog = {
      id: Date.now(),
      time: currentTime.toLocaleTimeString(),
      message,
      type
    };
    setSystemLogs(prev => [...prev.slice(-50), newLog]);
  };

  const selectTrain = (train) => {
    setSelectedTrain(train);
    addLog(`Train ${train.number} selected for analysis`, 'info');
  };

  const optimizeSection = async () => {
    setOptimizationStatus('running');
    addLog('Initiating AI-powered section optimization', 'system');
    
    try {
      const result = await optimizationService.optimizeSection(trains);
      setRecommendations(result.recommendations);
      setMetrics(result.metrics);
      setOptimizationStatus('completed');
      addLog('Optimization completed. System efficiency improved by 15%', 'success');
    } catch (error) {
      addLog('Optimization failed: ' + error.message, 'error');
      setOptimizationStatus('error');
    }
  };

  const implementRecommendation = (recId) => {
    setRecommendations(prev => prev.filter(r => r.id !== recId));
    addLog('Recommendation implemented successfully', 'success');
  };

  const emergencyStop = () => {
    if (window.confirm('Initiate emergency stop for all trains?')) {
      addLog('EMERGENCY STOP activated - All trains halted', 'error');
      setTrains(prev => prev.map(train => ({ ...train, status: 'Emergency Stop', speed: 0 })));
    }
  };

  return (
    <div className="railway-system">
      <div className="header">
        <div className="logo-section">
          <div className="logo">IR</div>
          <div>
            <div className="system-title">Railway Traffic Management System</div>
            <div className="system-subtitle">Indian Railways - Advanced Control Center</div>
          </div>
        </div>
        <div className="status-bar">
          <div className="status-item">
            <div className="status-dot"></div>
            System Operational
          </div>
          <div className="status-item">
            <div className="status-dot warning"></div>
            {trains.length} Active Trains
          </div>
          <div className="status-item">
            <div className="status-dot critical"></div>
            {alerts.length} Alerts
          </div>
          <div className="status-item">
            {currentTime.toLocaleTimeString('en-IN')}
          </div>
        </div>
      </div>

      <div className="main-layout">
        <div className="panel">
          <div className="panel-header">
            Train Management - Section {activeSection}
          </div>
          <div className="panel-content">
            {trains.map(train => (
              <TrainCard 
                key={train.id} 
                train={train} 
                isSelected={selectedTrain?.id === train.id}
                onSelect={selectTrain}
              />
            ))}
            
            <div className="control-panel">
              <button 
                className="control-btn" 
                onClick={optimizeSection}
                disabled={optimizationStatus === 'running'}
              >
                {optimizationStatus === 'running' ? 'Optimizing...' : 'AI Optimize'}
              </button>
              <button className="control-btn" onClick={() => addLog('Manual simulation initiated')}>
                Run Simulation
              </button>
              <button className="control-btn" onClick={() => addLog('Performance report generated')}>
                Generate Report
              </button>
              <button className="control-btn" onClick={() => addLog('System data refreshed')}>
                Refresh Data
              </button>
              <button className="control-btn emergency" onClick={emergencyStop}>
                Emergency Stop
              </button>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            Track Layout & Real-time Operations
          </div>
          <div className="panel-content">
            <TrackLayout trains={trains} />
            <Timetable trains={trains} />
            {recommendations.map(rec => (
              <RecommendationCard 
                key={rec.id} 
                recommendation={rec}
                onImplement={implementRecommendation}
                onReject={(id) => setRecommendations(prev => prev.filter(r => r.id !== id))}
                onLog={addLog}
              />
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            System Analytics & Monitoring
          </div>
          <div className="panel-content">
            <MetricsGrid metrics={metrics} />
            <PerformanceChart data={performanceData} />
            <SystemLogs logs={systemLogs} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;