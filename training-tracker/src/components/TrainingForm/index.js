import React from 'react';
import './TrainingForm.css';

const TrainingForm = ({ formData, onSubmit, onChange, onCancel }) => {
  return (
    <form className="training-form" onSubmit={onSubmit}>
      <div className="form-group">
        <label htmlFor="date">Дата (ДД.ММ.ГГГГ)</label>
        <input
          type="date"
          id="date"
          value={formData.date}
          onChange={(e) => onChange('date', e.target.value)}
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="distance">Пройдено (км)</label>
        <input
          type="number"
          id="distance"
          step="0.1"
          min="0"
          value={formData.distance}
          onChange={(e) => onChange('distance', e.target.value)}
          placeholder="0.0"
          required
        />
      </div>
      
      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {formData.editingId ? 'Сохранить' : 'OK'}
        </button>
        
        {formData.editingId && (
          <button 
            type="button" 
            className="cancel-btn"
            onClick={onCancel}
          >
            Отмена
          </button>
        )}
      </div>
    </form>
  );
};

export default TrainingForm;