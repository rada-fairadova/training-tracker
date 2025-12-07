import React, { useState, useEffect } from 'react';
import TrainingForm from './components/TrainingForm';
import TrainingTable from './components/TrainingTable';
import './App.css';

function App() {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('training-records');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: 1, date: '2024-03-15', distance: 5.7 },
      { id: 2, date: '2024-03-14', distance: 14.2 },
      { id: 3, date: '2024-03-12', distance: 3.4 },
      { id: 4, date: '2024-03-10', distance: 8.5 },
      { id: 5, date: '2024-03-08', distance: 12.1 },
    ];
  });

  const [formData, setFormData] = useState({
    date: '',
    distance: '',
    editingId: null
  });

  useEffect(() => {
    localStorage.setItem('training-records', JSON.stringify(records));
  }, [records]);

  const handleSubmit = () => {
    if (!formData.date || !formData.distance) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    const distance = parseFloat(formData.distance);
    if (isNaN(distance) || distance <= 0) {
      alert('Пожалуйста, введите корректное расстояние (больше 0)');
      return;
    }

    const existingRecordIndex = records.findIndex(
      record => record.date === formData.date
    );

    if (existingRecordIndex !== -1) {
      if (formData.editingId) {
        setRecords(records.map(record => 
          record.id === formData.editingId 
            ? { ...record, date: formData.date, distance: distance }
            : record
        ));
      } else {
        const updatedRecords = [...records];
        updatedRecords[existingRecordIndex] = {
          ...updatedRecords[existingRecordIndex],
          distance: updatedRecords[existingRecordIndex].distance + distance
        };
        setRecords(updatedRecords);
      }
    } else {
      if (formData.editingId) {
        setRecords(records.map(record => 
          record.id === formData.editingId 
            ? { ...record, date: formData.date, distance: distance }
            : record
        ));
      } else {
        const newRecord = {
          id: Date.now(),
          date: formData.date,
          distance: distance
        };
        setRecords([...records, newRecord]);
      }
    }

    setFormData({ date: '', distance: '', editingId: null });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCancelEdit = () => {
    setFormData({ date: '', distance: '', editingId: null });
  };

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      setRecords(records.filter(record => record.id !== id));
    }
  };

  const handleEdit = (record) => {
    setFormData({
      date: record.date,
      distance: record.distance.toString(),
      editingId: record.id
    });
    document.querySelector('.container').scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearAll = () => {
    if (window.confirm('Вы уверены, что хотите удалить все записи?')) {
      setRecords([]);
    }
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">🏃‍♂️</span>
            Учёт тренировок
          </h1>
          <p className="app-subtitle">Отслеживайте ваши тренировки и прогулки</p>
        </header>

        <div className="form-section">
          <h2 className="section-title">
            {formData.editingId ? 'Редактирование тренировки' : 'Добавить тренировку'}
          </h2>
          <TrainingForm
            formData={formData}
            onSubmit={handleSubmit}
            onInputChange={handleInputChange}
            onCancel={handleCancelEdit}
          />
        </div>

        <div className="table-section">
          <h2 className="section-title">История тренировок</h2>
          <TrainingTable
            records={records}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onClearAll={handleClearAll}
          />
        </div>

        <footer className="app-footer">
          <p>© {new Date().getFullYear()} Трекер тренировок. Всего записей: {records.length}</p>
          <p className="footer-note">
            Данные сохраняются автоматически в вашем браузере
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
