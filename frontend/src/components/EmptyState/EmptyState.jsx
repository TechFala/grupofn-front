import React from 'react';
import './EmptyState.css';

const EmptyState = ({ 
  icon = '', 
  title = 'Nenhum item encontrado', 
  message = 'Não há itens para exibir no momento.',
  actionLabel,
  onAction
}) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
      {actionLabel && onAction && (
        <button className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;


