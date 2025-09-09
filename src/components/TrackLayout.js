import React from 'react';

const TrackLayout = ({ trains }) => {
  return (
    <div className="track-layout">
      <div className="track-container">
        <div className="track track-1">
          <div className="track-label">Track 1</div>
          <div className="train-position" style={{ left: '20%' }}>
            <div className="train-icon">T001</div>
          </div>
          <div className="signal green" style={{ left: '80%' }}></div>
        </div>
        <div className="track track-2">
          <div className="track-label">Track 2</div>
          <div className="train-position" style={{ left: '60%' }}>
            <div className="train-icon">T002</div>
          </div>
          <div className="signal red" style={{ left: '40%' }}></div>
        </div>
        <div className="track track-3">
          <div className="track-label">Track 3</div>
          <div className="train-position" style={{ left: '35%' }}>
            <div className="train-icon">T003</div>
          </div>
          <div className="signal yellow" style={{ left: '70%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default TrackLayout;