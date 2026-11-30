import React, { useState } from 'react';
import './Features.css';
import { FEATURE_CARDS } from '../../constants/navigation';

export function FeatureCards() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleCardClick = (id) => {
    setSelectedFeature((prev) => (prev === id ? null : id));
  };

  return (
    <div className="features-container">
      <div className="features-grid">
        {FEATURE_CARDS.map((card) => {
          const isSelected = selectedFeature === card.id;
          return (
            <div
              key={card.id}
              className={`feature-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleCardClick(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(card.id);
                }
              }}
              title="Нажмите, чтобы раскрыть подробности"
            >
              <div className="feature-card-header">
                <span className="feature-id">{card.id}</span>
                <span className="feature-title">{card.title}</span>
              </div>
              {isSelected && (
                <p className="feature-detail-text">
                  {card.subtitle}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
