import React, { useRef, useEffect } from 'react';

const SystemLogs = ({ logs }) => {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="chart-container">
      <h4>System Logs</h4>
      <div className="system-logs" ref={logRef}>
        {logs.map(log => (
          <div key={log.id} className={`log-entry ${log.type}`}>
            <span className="log-time">{log.time}</span>
            {log.message}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemLogs;