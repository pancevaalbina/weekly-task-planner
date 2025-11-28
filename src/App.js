import React, { useState, useEffect } from 'react';
import './App.css';

const daysOfWeek = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

function App() {
  const getInitialTasks = () => {
    const savedTasks = localStorage.getItem('weeklyTodoTasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return {
      Понедельник: [],
      Вторник: [],
      Среда: [],
      Четверг: [],
      Пятница: [],
      Суббота: [],
      Воскресенье: []
    };
  };

  const [tasks, setTasks] = useState(getInitialTasks);
  const [newTaskText, setNewTaskText] = useState('');
  const [selectedDay, setSelectedDay] = useState('Понедельник');

  useEffect(() => {
    localStorage.setItem('weeklyTodoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (newTaskText.trim() === '') return;
    
    const updatedTasks = { ...tasks };
    updatedTasks[selectedDay].push(newTaskText);
    setTasks(updatedTasks);
    setNewTaskText('');
  };

  const handleDeleteTask = (day, taskIndex) => {
    const updatedTasks = { ...tasks };
    updatedTasks[day].splice(taskIndex, 1);
    setTasks(updatedTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div className="App">
      <h1>🗓️ Мои задачи на неделю</h1>
      
      <div className="add-task-form">
        <h2>Добавить новую задачу</h2>
        <div className="form-controls">
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
          >
            {daysOfWeek.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Введите задачу..."
          />
          <button onClick={handleAddTask}>Добавить задачу</button>
        </div>
      </div>

      <div className="table-container">
        <table className="todo-table">
          <thead>
            <tr>
              {daysOfWeek.map(day => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {daysOfWeek.map(day => (
                <td key={day}>
                  <ul>
                    {tasks[day].map((task, index) => (
                      <li key={index}>
                        <span className="task-text">{task}</span>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteTask(day, index)}
                          title="Удалить задачу"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                    {tasks[day].length === 0 && (
                      <li className="empty-task">Нет задач</li>
                    )}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;