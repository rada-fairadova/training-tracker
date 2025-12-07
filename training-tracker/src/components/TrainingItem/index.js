import React from 'react';
import './TrainingItem.css';

const TrainingItem = ({ record, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <tr className="training-item">
      <td className="training-date">
        <span className="date-display">{formatDate(record.date)}</span>
      </td>
      <td className="training-distance">
        <span className="distance-value">{record.distance.toFixed(1)}</span>
        <span className="distance-unit"> км</span>
      </td>
      <td className="training-actions">
        <div className="actions-container">
          <button 
            className="action-btn edit-btn"
            onClick={() => onEdit(record)}
            title="Редактировать"
            aria-label="Редактировать"
          >
            <span className="icon">✎</span>
            <span className="tooltip">Редактировать</span>
          </button>
          <button 
            className="action-btn delete-btn"
            onClick={() => onDelete(record.id)}
            title="Удалить"
            aria-label="Удалить"
          >
            <span className="icon">✘</span>
            <span className="tooltip">Удалить</span>
          </button>
        </div>
      </td>
    </tr>
  );
};

export default TrainingItem;
