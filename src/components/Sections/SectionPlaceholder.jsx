import React from 'react';
import './SectionPlaceholder.css';
import { SECTION_DETAILS } from '../../constants/navigation';

export function SectionPlaceholder({ sectionId, onBackToOverview }) {
  const section = SECTION_DETAILS[sectionId] || {
    tag: 'РАЗДЕЛ',
    title: 'Информация раздела',
    description: 'Контент находится в разработке.',
    items: []
  };

  return (
    <div className="section-placeholder" role="region" aria-label={section.title}>
      <div className="section-header">
        <span className="section-tag">{section.tag}</span>
        <h2 className="section-title">{section.title}</h2>
        <p className="section-desc">{section.description}</p>
      </div>

      <div className="section-cards-grid">
        {section.items.map((item) => (
          <div key={item.id} className="section-card">
            <div className="section-card-index">{item.id}</div>
            <h3 className="section-card-heading">{item.title}</h3>
            <p className="section-card-text">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="section-actions">
        <button 
          className="btn-back-overview"
          onClick={onBackToOverview}
        >
          Вернуться к обзору 
        </button>
      </div>
    </div>
  );
}
