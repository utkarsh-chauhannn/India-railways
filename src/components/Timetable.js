import React from 'react';

const Timetable = ({ trains }) => {
  return (
    <div className="timetable-container">
      <div className="section-header">
        <h3>Train Timetable</h3>
      </div>
      <div className="timetable-grid">
        <div className="timetable-header">
          <div>Train</div>
          <div>Route</div>
          <div>Sch. Arrival</div>
          <div>Est. Arrival</div>
          <div>Sch. Departure</div>
          <div>Est. Departure</div>
          <div>Status</div>
        </div>
        {trains.map(train => (
          <div key={train.id} className="timetable-row">
            <div className="train-info">
              <div className="train-number">{train.number}</div>
              <div className="train-name-small">{train.name}</div>
            </div>
            <div>{train.route}</div>
            <div>{train.scheduledArrival}</div>
            <div className={train.delay > 0 ? 'delayed-time' : train.delay < 0 ? 'early-time' : 'ontime-time'}>
              {train.estimatedArrival}
            </div>
            <div>{train.scheduledDeparture}</div>
            <div className={train.delay > 0 ? 'delayed-time' : train.delay < 0 ? 'early-time' : 'ontime-time'}>
              {train.estimatedDeparture}
            </div>
            <div className={`status-cell ${train.status.toLowerCase().replace(' ', '-')}`}>
              {train.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timetable;