import React, { useState } from 'react';

export function HeroContent({ onExploreClick }) {
  const [activeCircle, setActiveCircle] = useState(null);

  return (
    <div className="hero-content-right">
      <h1 className="hero-heading">
        Ближе к природе.<br />
        Ближе к важному.
      </h1>

      <p className="hero-description">
        Откройте новые направления и познакомьтесь с тем, что мы подготовили для вас.
      </p>

      <div className="hero-action-row">
        <button 
          type="button"
          className="btn-more"
          onClick={onExploreClick}
        >
          Подробнее
        </button>

        <div className="color-badges-group">
          <button 
            type="button"
            className={`color-badge-card ${activeCircle === 'amber' ? 'is-active' : ''}`}
            onClick={() => setActiveCircle(activeCircle === 'amber' ? null : 'amber')}
            aria-label="Amber"
          >
            <div className="circle-sample circle-amber" />
          </button>

          <button 
            type="button"
            className={`color-badge-card ${activeCircle === 'green' ? 'is-active' : ''}`}
            onClick={() => setActiveCircle(activeCircle === 'green' ? null : 'green')}
            aria-label="Green"
          >
            <div className="circle-sample circle-green" />
          </button>
        </div>
      </div>
    </div>
  );
}