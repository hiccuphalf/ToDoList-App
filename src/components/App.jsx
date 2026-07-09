import React, { useState } from "react";

function App() {
  const [data, setNew] = useState("");
  const [tasks, updateTasks] = useState([]);

  function updateData(event) {
    const newItem = event.target.value;
    setNew(newItem);
  }

  function Update() {
    updateTasks((prevValue) => {
      return [...prevValue, data];
    });
    setNew("");
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input
          type="text"
          value={data}
          onChange={updateData}
          placeholder="Add your Task"
        />
        <button onClick={Update}>
          <span>Add</span>
        </button>
      </div>
      <div>
        <ul>
          {tasks.map((toDoItem) => {
            return <li>{toDoItem}</li>;
          })}
        </ul>
      </div>
    </div>
  );
}

export default App;
