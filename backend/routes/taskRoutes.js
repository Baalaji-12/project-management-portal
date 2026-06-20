const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// GET    /tasks       — Fetch all tasks
router.get('/', getTasks);

// POST   /tasks       — Create a new task
router.post('/', createTask);

// PUT    /tasks/:id   — Update a task by ID
router.put('/:id', updateTask);

// DELETE /tasks/:id   — Delete a task by ID
router.delete('/:id', deleteTask);

module.exports = router;
