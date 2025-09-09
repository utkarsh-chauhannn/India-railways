export const formatTime = (date) => {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

export const addMinutesToTime = (timeStr, minutes) => {
  const [hours, mins] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, mins + minutes);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculateDelay = (scheduled, estimated) => {
  const scheduledTime = new Date(`1970-01-01T${scheduled}:00`);
  const estimatedTime = new Date(`1970-01-01T${estimated}:00`);
  return (estimatedTime - scheduledTime) / (1000 * 60); // minutes
};