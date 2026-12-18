
import { useNavigate } from "react-router-dom";
import '../App.css'
import TaskForm from "../components/TaskForm";
import { createTask } from "../services/taskService";

const AddTask = () => {
  const navigate = useNavigate();

  // CREATE TASK
  const handleAdd = async (data) => {
    try {
      const res = await createTask(data);

      alert(res.message);

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="form-container">

      <h1>Add New Task</h1>

      <TaskForm
        onSubmit={handleAdd}
        buttonText="Create Task"
      />

    </div>
  );
};

export default AddTask;
