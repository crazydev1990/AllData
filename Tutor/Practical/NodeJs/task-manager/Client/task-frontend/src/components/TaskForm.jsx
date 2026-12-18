
import { useEffect, useState } from "react";
import { SERVER_URL } from "../config/api";

const TaskForm = ({ initialData, onSubmit, buttonText }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    dueDate: ""
  });

  const [image, setImage] = useState(null);

  // EDIT DATA FORM MA SET KARVA
  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        status: initialData.status || "Pending",
        priority: initialData.priority || "Medium",
        dueDate: initialData.dueDate
          ? initialData.dueDate.slice(0, 10)
          : ""
      });
    }
  }, [initialData]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // FORM SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", form.title);
    data.append("description", form.description);
    data.append("status", form.status);
    data.append("priority", form.priority);
    data.append("dueDate", form.dueDate);

    if (image) {
      data.append("image", image);
    }

    onSubmit(data);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <label>Task Title</label>
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Enter task title"
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Enter task description"
      />

      <label>Status</label>
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <label>Priority</label>
      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <label>Due Date</label>
      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
      />

      <label>Task Image</label>
      <input
        type="file"
        accept="image/jpeg,image/png,image/jpg,image/webp"
        onChange={(e) => setImage(e.target.files[0])}
      />

      {initialData?.image && (
        <div className="current-image">
          <p>Current Image</p>

          <img
            src={`${SERVER_URL}/uploads/${initialData.image}`}
            alt="Task"
            className="preview-image"
          />
        </div>
      )}

      <button type="submit" className="submit-btn">
        {buttonText}
      </button>

    </form>
  );
};

export default TaskForm;
