
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import TaskForm from "../components/TaskForm";

import {
  editTask,
  updateTask
} from "../services/taskService";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);

  // EDIT - GET OLD DATA
  useEffect(() => {
    const loadTask = async () => {
      try {
        const res = await editTask(id);

        setTask(res.data);
      } catch (error) {
        alert(error.message);
        navigate("/");
      }
    };

    loadTask();
  }, [id, navigate]);

  // UPDATE - SAVE CHANGED DATA
  const handleUpdate = async (data) => {
    try {
      const res = await updateTask(id, data);

      alert(res.message);

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  if (!task) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="form-container">

      <h1>Edit Task</h1>

      <TaskForm
        initialData={task}
        onSubmit={handleUpdate}
        buttonText="Update Task"
      />

    </div>
  );
};

export default EditTask;
