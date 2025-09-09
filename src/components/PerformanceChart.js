import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data }) => {
  return (
    <div className="chart-container">
      <h4>System Performance Metrics</h4>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="efficiency" stroke="#2196F3" strokeWidth={2} />
          <Line type="monotone" dataKey="throughput" stroke="#4CAF50" strokeWidth={2} />
          <Line type="monotone" dataKey="onTime" stroke="#FF9800" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;