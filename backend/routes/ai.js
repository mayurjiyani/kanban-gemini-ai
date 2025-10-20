const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');
const Task = require('../models/Task');

// Initialize Gemini AI
const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Summarize all tasks in a project
router.post('/summarize/:projectId', async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId });

    if (tasks.length === 0) {
      return res.json({ summary: 'No tasks found in this project.' });
    }

    // Prepare task data for AI
    const taskData = tasks.map((task, index) =>
      `${index + 1}. [${task.status}] ${task.title}: ${task.description || 'No description'}`
    ).join('\n');

    const prompt = `Provide a comprehensive summary of the following project tasks. Include:
- Total number of tasks
- Tasks breakdown by status
- Key themes or areas of focus
- Any patterns or insights you notice

Tasks:
${taskData}`;

    const result = await genAI.models.generateContent({
      model: 'gemini-2.0-flash-001',
      contents: prompt
    });
    const summary = result.text;

    res.json({ summary });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ message: 'Error generating summary', error: error.message });
  }
});

// Answer questions about a specific task
router.post('/ask/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const question = req.body.question;

    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const prompt = `Given the following task details, please answer the question:

Task Title: ${task.title}
Description: ${task.description || 'No description'}
Status: ${task.status}
Created: ${task.createdAt}
Last Updated: ${task.updatedAt}

Question: ${question}

Please provide a helpful and relevant answer based on the task information.`;

    const result = await genAI.models.generateContent({
      model: 'gemini-2.0-flash-001',
      contents: prompt
    });
    const answer = result.text;

    res.json({ answer });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ message: 'Error generating answer', error: error.message });
  }
});

// General Q&A about the project
router.post('/chat/:projectId', async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId });
    const question = req.body.question;

    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const taskData = tasks.map((task, index) =>
      `${index + 1}. [${task.status}] ${task.title}: ${task.description || 'No description'}`
    ).join('\n');

    const prompt = `You are an AI assistant helping with project management. Based on the following project tasks, answer the user's question:

Tasks:
${taskData}

User Question: ${question}

Provide a helpful, specific answer based on the task data.`;

    const result = await genAI.models.generateContent({
      model: 'gemini-2.0-flash-001',
      contents: prompt
    });
    const answer = result.text;

    res.json({ answer });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ message: 'Error generating answer', error: error.message });
  }
});

module.exports = router;
