import axios from './axios';

export const summarizeProject = async (projectId) => {
  const response = await axios.post(`/ai/summarize/${projectId}`);
  return response.data;
};

export const askAboutTask = async (taskId, question) => {
  const response = await axios.post(`/ai/ask/${taskId}`, { question });
  return response.data;
};

export const chatAboutProject = async (projectId, question) => {
  const response = await axios.post(`/ai/chat/${projectId}`, { question });
  return response.data;
};
