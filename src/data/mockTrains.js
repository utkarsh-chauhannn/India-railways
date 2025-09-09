export const initialTrains = [
  {
    id: 'T001',
    number: '12002',
    name: 'Shatabdi Express',
    route: 'NDLS - AGC',
    status: 'Running',
    delay: 15,
    priority: 'High',
    platform: 16,
    currentLocation: 'Approaching Junction A',
    speed: 85,
    scheduledArrival: '14:30',
    estimatedArrival: '14:45',
    scheduledDeparture: '14:35',
    estimatedDeparture: '14:50'
  },
  {
    id: 'T002',
    number: '12951',
    name: 'Mumbai Rajdhani',
    route: 'NDLS - CSTM',
    status: 'On Time',
    delay: 0,
    priority: 'High',
    platform: 4,
    currentLocation: 'Platform 4',
    speed: 0,
    scheduledArrival: '14:15',
    estimatedArrival: '14:15',
    scheduledDeparture: '14:25',
    estimatedDeparture: '14:25'
  },
  {
    id: 'T003',
    number: '12626',
    name: 'Kerala Express',
    route: 'NDLS - TVC',
    status: 'Early',
    delay: -5,
    priority: 'Medium',
    platform: 12,
    currentLocation: 'Track 3 Section B',
    speed: 95,
    scheduledArrival: '15:00',
    estimatedArrival: '14:55',
    scheduledDeparture: '15:10',
    estimatedDeparture: '15:05'
  },
  {
    id: 'T004',
    number: '14723',
    name: 'Kalindi Express',
    route: 'NDLS - KGP',
    status: 'Delayed',
    delay: 45,
    priority: 'Medium',
    platform: 9,
    currentLocation: 'Outer Signal',
    speed: 0,
    scheduledArrival: '13:30',
    estimatedArrival: '14:15',
    scheduledDeparture: '13:45',
    estimatedDeparture: '14:30'
  }
];

export const performanceData = [
  { time: '10:00', efficiency: 85, throughput: 82, onTime: 78 },
  { time: '11:00', efficiency: 88, throughput: 85, onTime: 82 },
  { time: '12:00', efficiency: 82, throughput: 78, onTime: 75 },
  { time: '13:00', efficiency: 90, throughput: 88, onTime: 85 },
  { time: '14:00', efficiency: 87, throughput: 84, onTime: 81 }
];