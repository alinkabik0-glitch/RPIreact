import React from 'react';
import './Navbar.css';

export function Navbar({ activeTab, onSelectTab, onOpenSelectModal }) {
  const navItems = [
    { id: 'overview', title: 'Обзор' },
    { id: 'directions', title: 'Направления' },
    { id: 'programs', title: 'Программы' },
    { id: 'events', title: 'События' },
    { id: 'news', title: 'Новости' },
    { id: 'contacts', title: 'Контакты' },
  ];

  return (
    <header className="navbar-container">
      <nav className="navbar-card">
        <button 
          className="navbar-brand"
          onClick={() => onSelectTab('overview')}
          title="На главную: VERDE"
        >
          VERDE
        </button>

        <ul className="navbar-links" role="tablist">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <li key={item.id} role="presentation">
                <button
                  role="tab"
                  aria-selected={isActive}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectTab(item.id)}
                >
                  {item.title}
                  {isActive && <span className="active-dot" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="navbar-actions">
          <button 
            className="btn-select"
            onClick={onOpenSelectModal}
            title="Открыть форму выбора"
          >
            Выбрать
          </button>
        </div>
      </nav>
    </header>
  );
}
