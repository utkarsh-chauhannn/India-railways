export const calculateThroughput = (trains) => {
  const runningTrains = trains.filter(train => train.speed > 0);
  return Math.round((runningTrains.length / trains.length) * 100);
};

export const calculateAverageDelay = (trains) => {
  const totalDelay = trains.reduce((sum, train) => sum + Math.max(0, train.delay), 0);
  return Math.round(totalDelay / trains.length);
};

export const calculateOnTimePerformance = (trains) => {
  const onTimeTrains = trains.filter(train => train.delay <= 0);
  return Math.round((onTimeTrains.length / trains.length) * 100);
};

export const generateOptimizationRecommendations = (trains) => {
  const recommendations = [];
  
  trains.forEach(train => {
    if (train.delay > 30) {
      recommendations.push({
        id: `R${Date.now()}_${train.id}`,
        type: 'route',
        priority: 'high',
        message: `Consider rerouting ${train.number} to reduce delay`,
        impact: `-${Math.round(train.delay * 0.4)} minutes`,
        trainId: train.id
      });
    }
  });

  return recommendations;
};