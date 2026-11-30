import React from 'react';
import './SelectionModal.css';

export function SelectionModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть модальное окно">
          ✕
        </button>

        <div className="modal-header">
          <span className="modal-tag">ЗАГЛУШКА</span>
          <h2 className="modal-title">Выбор направления</h2>
          <p className="modal-subtitle">
            Раздел находится в разработке. Здесь будет форма выбора программы.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-cancel" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}