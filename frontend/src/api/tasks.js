import axios from './axios';

export const getTasksByProject = async (projectId) => {
  const response = await axios.get(`/tasks/project/${projectId}`);
  return response.data;
};

export const getTask = async (id) => {
  const response = await axios.get(`/tasks/${id}`);
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await axios.post('/tasks', taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await axios.put(`/tasks/${id}`, taskData);
  return response.data;
};

export const bulkUpdateTasks = async (tasks) => {
  const response = await axios.put('/tasks/bulk/update', { tasks });
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await axios.delete(`/tasks/${id}`);
  return response.data;
};
