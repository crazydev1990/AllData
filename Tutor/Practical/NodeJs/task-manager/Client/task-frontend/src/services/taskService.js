import { API_URL } from "../config/api";

// GET TOKEN
const getToken = () => {
  return localStorage.getItem("token");
};

// RESPONSE HANDLE
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

// CREATE TASK
export const createTask = async (formData) => {
  const response = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    body: formData
  });

  return handleResponse(response);
};

// GET ALL TASKS
export const getTasks = async () => {
  const response = await fetch(`${API_URL}/`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  return handleResponse(response);
};

// GET SINGLE TASK
export const getTask = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  return handleResponse(response);
};

// EDIT TASK
export const editTask = async (id) => {
  const response = await fetch(`${API_URL}/edit/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  return handleResponse(response);
};

// UPDATE TASK
export const updateTask = async (id, formData) => {
  const response = await fetch(`${API_URL}/update/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    body: formData
  });

  return handleResponse(response);
};

// DELETE TASK
export const deleteTask = async (id) => {
  const response = await fetch(`${API_URL}/delete/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  return handleResponse(response);
};
