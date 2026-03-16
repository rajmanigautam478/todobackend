import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

   useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data))
  }, []);

  // ADD task
  const addTask = async () => {
    if (task === "") return;

    const res = await axios.post("http://localhost:5000/tasks", {
      text: task
    });

    setTasks([...tasks, res.data]);
    setTask("");
  };

  // DELETE task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);

    setTasks(tasks.filter((t) => t._id !== id));
  };

  return (
    <>
      <h2>Todo App</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      {tasks.map((t) => (
        <div key={t._id}>
          {t.text}
          <button onClick={() => deleteTask(t._id)}>Delete</button>
        </div>
      ))}
    </>
  );
};

export default App;