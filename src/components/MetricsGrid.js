import React from 'react';

const MetricsGrid = ({ metrics }) => {
  return (
    <div className="metrics-grid">
      <div className="metric-card">
        <div className="metric-value">{metrics.throughput}%</div>
        <div className="metric-label">Section Throughput</div>
      </div>
      <div className="metric-card">
        <div className="metric-value">{metrics.avgDelay}m</div>
        <div className="metric-label">Average Delay</div>
      </div>
      <div className="metric-card">
        <div className="metric-value">{metrics.onTime}%</div>
        <div className="metric-label">On-Time Performance</div>
      </div>
      <div className="metric-card">
        <div className="metric-value">{metrics.platformUtil}%</div>
        <div className="metric-label">Platform Utilization</div>
      </div>
    </div>
  );
};

export default MetricsGrid;