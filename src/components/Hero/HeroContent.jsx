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
          className="btn-more"
          onClick={onExploreClick}
          title="Узнать подробнее о направлениях VERDE"
        >
          Подробнее
        </button>

        <div className="color-badges-group">
          <button 
            type="button"
            className={`color-badge-card ${activeCircle === 'amber' ? 'is-active' : ''}`}
            onClick={() => setActiveCircle(activeCircle === 'amber' ? null : 'amber')}
            title="Палитра: Теплый янтарь"
            aria-label="Цветовой акцент: Янтарь"
          >
            <div className="circle-sample circle-amber" />
          </button>

          <button 
            type="button"
            className={`color-badge-card ${activeCircle === 'green' ? 'is-active' : ''}`}
            onClick={() => setActiveCircle(activeCircle === 'green' ? null : 'green')}
            title="Палитра: Лесной зеленый"
            aria-label="Цветовой акцент: Зеленый"
          >
            <div className="circle-sample circle-green" />
          </button>
        </div>
      </div>
    </div>
  );
}
