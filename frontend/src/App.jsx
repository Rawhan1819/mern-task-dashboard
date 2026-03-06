import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");

  const sections = ["Work", "Study", "Personal"];


  // FETCH TASKS
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };


  // ADD TASK
  const handleAddTask = async () => {
    if (!title.trim()) return;

    await axios.post(API, {
      title,
      category
    });

    setTitle("");
    fetchTasks();
  };


  // DELETE TASK
  const handleDeleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };


  // TOGGLE COMPLETE
  const handleToggle = async (task) => {
    await axios.put(`${API}/${task._id}`, {
      completed: !task.completed
    });

    fetchTasks();
  };


  // ENTER KEY HANDLER
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };


  useEffect(() => {
    fetchTasks();
  }, []);


  const completedCount = tasks.filter(t => t.completed).length;


  return (

    <div>

      {/* NAVBAR */}
      <nav className="navbar">

        <h2>Task Manager</h2>

        <div className="navRight">
          <span>Total Tasks: {tasks.length}</span>
          <span>Completed: {completedCount}</span>
        </div>

      </nav>


      <div className="container">

        <h1 className="title">Task Dashboard</h1>


        {/* DASHBOARD STATS */}

        <div className="stats">

          <div className="statCard">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="statCard">
            <h3>Completed</h3>
            <p>{completedCount}</p>
          </div>

          <div className="statCard">
            <h3>Pending</h3>
            <p>{tasks.length - completedCount}</p>
          </div>

        </div>


        {/* TASK INPUT */}

        <div className="taskInput">

          <input
            placeholder="Add new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Work</option>
            <option>Study</option>
            <option>Personal</option>
          </select>

          <button onClick={handleAddTask}>
            Add Task
          </button>

        </div>


        {/* TASK SECTIONS */}

        <div className="sections">

          {sections.map(section => (

            <div className="card" key={section}>

              <h2>{section}</h2>

              {tasks
                .filter(task => task.category === section)
                .map(task => (

                  <div className="task" key={task._id}>

                    <span
                      className={task.completed ? "completed" : ""}
                      onClick={() => handleToggle(task)}
                    >
                      {task.title}
                    </span>

                    <button
                      onClick={() => handleDeleteTask(task._id)}
                    >
                      ✕
                    </button>

                  </div>

                ))}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;