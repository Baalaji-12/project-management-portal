const mongoose = require('mongoose');
const Task = require('../models/Task');

// In-memory fallback database
let tasksInMemory = [
  {
    _id: "mock-1",
    title: "Setup MongoDB Atlas",
    description: "Please replace MONGO_URI in backend/.env with your MongoDB connection string to use real persistent storage.",
    status: "Pending",
    created_at: new Date()
  },
  {
    _id: "mock-2",
    title: "Explore the Project Management Portal",
    description: "Currently running with in-memory storage fallback since no MongoDB connection could be established.",
    status: "In Progress",
    created_at: new Date()
  }
];

const useInMemory = () => mongoose.connection.readyState !== 1;

// @desc    Get all tasks
// @route   GET /tasks
const getTasks = async (req, res) => {
  try {
    if (useInMemory()) {
      return res.status(200).json([...tasksInMemory].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
    }
    const tasks = await Task.find().sort({ created_at: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create a new task
// @route   POST /tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and Description are required' });
    }

    if (useInMemory()) {
      const newTask = {
        _id: 'mock-' + Math.random().toString(36).substr(2, 9),
        title,
        description,
        status: status || 'Pending',
        created_at: new Date()
      };
      tasksInMemory.push(newTask);
      return res.status(201).json(newTask);
    }

    const task = await Task.create({ title, description, status });
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
};

// @desc    Update a task (e.g., mark as completed)
// @route   PUT /tasks/:id
const updateTask = async (req, res) => {
  try {
    if (useInMemory()) {
      const taskIndex = tasksInMemory.findIndex(t => t._id === req.params.id);
      if (taskIndex === -1) {
        return res.status(404).json({ message: 'Task not found' });
      }
      tasksInMemory[taskIndex] = {
        ...tasksInMemory[taskIndex],
        ...req.body
      };
      return res.status(200).json(tasksInMemory[taskIndex]);
    }

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /tasks/:id
const deleteTask = async (req, res) => {
  try {
    if (useInMemory()) {
      const taskIndex = tasksInMemory.findIndex(t => t._id === req.params.id);
      if (taskIndex === -1) {
        return res.status(404).json({ message: 'Task not found' });
      }
      tasksInMemory.splice(taskIndex, 1);
      return res.status(200).json({ message: 'Task deleted successfully' });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
