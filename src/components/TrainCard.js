import React from 'react';

const TrainCard = ({ train, isSelected, onSelect }) => {
  return (
    <div 
      className={`train-card ${train.priority.toLowerCase()} ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(train)}
    >
      <div className="train-header">
        <div className="train-number">{train.number}</div>
        <div className={`status-indicator ${train.status.toLowerCase().replace(' ', '-')}`}>
          {train.status}
        </div>
      </div>
      <div className="train-name">{train.name}</div>
      <div className="train-route">{train.route}</div>
      <div className="train-details">
        <div className="detail-item">
          <span className="label">Platform:</span>
          <span className="value">{train.platform}</span>
        </div>
        <div className="detail-item">
          <span className="label">Delay:</span>
          <span className={`value ${train.delay > 0 ? 'delayed' : train.delay < 0 ? 'early' : 'ontime'}`}>
            {train.delay > 0 ? `+${train.delay}m` : train.delay < 0 ? `${train.delay}m` : 'On Time'}
          </span>
        </div>
        <div className="detail-item">
          <span className="label">Speed:</span>
          <span className="value">{train.speed} km/h</span>
        </div>
        <div className="detail-item">
          <span className="label">Location:</span>
          <span className="value">{train.currentLocation}</span>
        </div>
      </div>
    </div>
  );
};

export default TrainCard;