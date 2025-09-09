export const getPriorityColor = (priority) => {
  const colors = {
    High: '#F44336',
    Medium: '#FF9800',
    Low: '#4CAF50'
  };
  return colors[priority] || '#666';
};

export const getStatusColor = (status) => {
  const colors = {
    'Running': '#2196F3',
    'On Time': '#4CAF50',
    'Delayed': '#F44336',
    'Early': '#4CAF50',
    'Emergency Stop': '#F44336'
  };
  return colors[status] || '#666';
};

export const calculateEstimatedTime = (scheduledTime, delay) => {
  const [hours, minutes] = scheduledTime.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes + delay);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });
};