const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { validateTaskCreate, validateTaskUpdate } = require('../validators/taskValidator');

const router = express.Router();

router.use(authenticate);
router.post('/', validateTaskCreate, createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', validateTaskUpdate, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
