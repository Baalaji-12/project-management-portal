import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/tasks',
});

// Fetch all tasks
export const getTasks = () => API.get('/');

// Create a new task
export const createTask = (taskData) => API.post('/', taskData);

// Update a task by ID (e.g., mark as completed)
export const updateTask = (id, updatedData) => API.put(`/${id}`, updatedData);

// Delete a task by ID
export const deleteTask = (id) => API.delete(`/${id}`);
