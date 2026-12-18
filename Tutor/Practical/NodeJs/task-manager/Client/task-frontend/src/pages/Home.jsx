
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


import {
  getTasks,
  deleteTask
} from "../services/taskService";

import { SERVER_URL } from "../config/api";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET ALL TASKS
  const loadTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // DELETE TASK
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      try {
        const res = await deleteTask(id);

        alert(res.message);

        loadTasks();
      } catch (error) {
        alert(error.message);
      }
    }
  };

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="container">
      <Link to="/add" className="add-btn">
          + Add Task
        </Link>
      <div className="page-heading">
        <h1>My Tasks</h1>

        <Link to="/add" className="add-btn">
          + Add Task
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No tasks found.</p>
      ) : (

        <div className="task-grid">

          {tasks.map((task) => (

            <div className="task-card" key={task._id}>

              {task.image && (
                <img
                  src={`${SERVER_URL}/uploads/${task.image}`}
                  alt={task.title}
                  className="task-image"
                />
              )}

              <h2>{task.title}</h2>

              <p>{task.description}</p>

              <p>
                <strong>Status:</strong> {task.status}
              </p>

              <p>
                <strong>Priority:</strong> {task.priority}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {task.dueDate
                  ? task.dueDate.slice(0, 10)
                  : "Not Set"}
              </p>

              <div className="actions">

                <Link
                  to={`/task/${task._id}`}
                  className="view-btn"
                >
                  View
                </Link>

                <Link
                  to={`/edit/${task._id}`}
                  className="edit-btn"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="delete-btn"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default Home;
