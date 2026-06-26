import React, { useState } from 'react';
import "./App.css"

const App = () => {
  const [todo, setTodo] = useState("");
  const [tasks, setTasks] = useState([]);

  console.log(todo);

  const addTask = () => {
    if (todo.trim() !== "") {
      setTasks([...tasks, todo]);
      setTodo("");
    }
  };

  const deletedBtn = (index) => {
    const newTodos = tasks.filter((_, i) => i !== index);
    setTasks(newTodos);
  };

  return (
    <div className='Box'>
      <div className="container">
        <div className="Box-container">
               <h1 className='Box-title'>Todo Amallar</h1>
                <input
                  className='input'
                  type="text"
                  value={todo}
                  onChange={(e) => setTodo(e.target.value)} 
                />
                  <button className='btn liquid' onClick={addTask}>Qo'shish</button>

           <ul>
              {tasks.map((el, index) => (
                <li key={index} className="todo-item">
                  <span>{el}</span>
                  <button className='btn-delete' onClick={() => deletedBtn(index)}>O'chirish</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
    </div>
  );
};

export default App;