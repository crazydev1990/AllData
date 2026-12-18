
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import { getTask } from "../services/taskService";
import { SERVER_URL } from "../config/api";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);

  // GET SINGLE TASK
  useEffect(() => {
    const loadTask = async () => {
      try {
        const res = await getTask(id);
        setTask(res.data);
      } catch (error) {
        alert(error.message);
        navigate("/");
      }
    };

    loadTask();
  }, [id, navigate]);

  if (!task) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="form-container">

      <h1>Task Details</h1>

      {task.image && (
        <img
          src={`${SERVER_URL}/uploads/${task.image}`}
          alt={task.title}
          className="details-image"
          style={{ width: "100px", height: "80px" }}
        />
      )}

      <p><strong>Title:</strong> {task.title}</p>

      <p><strong>Description:</strong> {task.description}</p>

      <p><strong>Status:</strong> {task.status}</p>

      <p><strong>Priority:</strong> {task.priority}</p>

      <p>
        <strong>Due Date:</strong>{" "}
        {task.dueDate
          ? task.dueDate.slice(0, 10)
          : "Not Set"}
      </p>

      <Link to="/" className="back-btn">
        Back 
      </Link>

    </div>
  );
};

export default TaskDetails;
