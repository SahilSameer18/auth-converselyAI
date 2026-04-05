const Task = require('../models/mongo/taskModel');

const createTask = async (req, res) => {
  const { title, description, dueDate, status } = req.body;
  const task = await Task.create({
    userId: req.user.id,
    title,
    description,
    dueDate,
    status,
  });
  res.status(201).json({ task });
};

const getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id }).sort({ dueDate: 1 });
  res.json({ tasks });
};

const getTaskById = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json({ task });
};

const updateTask = async (req, res) => {
  const updates = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    updates,
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json({ task });
};

const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json({ message: 'Task deleted successfully' });
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
