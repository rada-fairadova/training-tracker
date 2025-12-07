import React from 'react';
import TrainingItem from '../TrainingItem';
import './TrainingTable.css';

const TrainingTable = ({ records, onEdit, onDelete, onClearAll }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getTotalDistance = () => {
    return records.reduce((total, record) => total + record.distance, 0);
  };

  if (records.length === 0) {
    return (
      <div className="training-table-empty">
        <div className="empty-state">
          <div className="empty-icon">🏃‍♂️</div>
          <h3>Нет данных о тренировках</h3>
          <p>Добавьте первую запись о своей тренировке или прогулке!</p>
        </div>
      </div>
    );
  }

  const sortedRecords = [...records].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="training-table-container">
      <div className="table-header">
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Всего записей:</span>
            <span className="stat-value">{records.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Общее расстояние:</span>
            <span className="stat-value">{getTotalDistance().toFixed(1)} км</span>
          </div>
        </div>
        {records.length > 0 && (
          <button 
            className="clear-all-btn"
            onClick={onClearAll}
            title="Очистить все записи"
          >
            Очистить все
          </button>
        )}
      </div>

      <div className="table-wrapper">
        <table className="training-table">
          <thead>
            <tr>
              <th className="date-column">
                <div className="th-content">
                  <span>Дата</span>
                  <span className="sort-indicator">↓</span>
                </div>
              </th>
              <th className="distance-column">
                <div className="th-content">
                  <span>Пройдено км</span>
                </div>
              </th>
              <th className="actions-column">
                <div className="th-content">
                  <span>Действия</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedRecords.map((record) => (
              <TrainingItem
                key={record.id}
                record={record}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <div className="summary">
          <div className="summary-item">
            <span>Среднее расстояние:</span>
            <strong>{(getTotalDistance() / records.length).toFixed(1)} км</strong>
          </div>
          <div className="summary-item">
            <span>Записей за {new Date().getFullYear()} год:</span>
            <strong>
              {records.filter(r => new Date(r.date).getFullYear() === new Date().getFullYear()).length}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingTable;
