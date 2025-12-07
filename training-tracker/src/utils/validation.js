export const validateForm = (date, distance) => {
    const errors = [];
  
    if (!date) {
      errors.push('Дата обязательна для заполнения');
    }
  
    if (!distance || isNaN(parseFloat(distance))) {
      errors.push('Введите корректное расстояние');
    } else if (parseFloat(distance) <= 0) {
      errors.push('Расстояние должно быть больше 0');
    }
  
    return errors;
  };
