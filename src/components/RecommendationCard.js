import React from 'react';

const RecommendationCard = ({ recommendation, onImplement, onReject, onLog }) => {
  return (
    <div className="recommendation-card">
      <div className="recommendation-header">
        <strong>AI Recommendation</strong>
        <div className="recommendation-type">{recommendation.type.toUpperCase()}</div>
      </div>
      <div>{recommendation.message}</div>
      <div className="recommendation-impact">
        Expected Impact: {recommendation.impact}
      </div>
      <div className="recommendation-actions">
        <button className="rec-btn" onClick={() => onImplement(recommendation.id)}>
          Implement
        </button>
        <button className="rec-btn" onClick={() => onReject(recommendation.id)}>
          Reject
        </button>
        <button className="rec-btn" onClick={() => onLog(`Reviewing recommendation ${recommendation.id}`)}>
          Review
        </button>
      </div>
    </div>
  );
};

export default RecommendationCard;