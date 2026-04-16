const express = require('express');
const taskController = require('../controllers/task.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(taskController.validateGetTasks, taskController.getAllTasks)
  .post(taskController.validateCreateTask, taskController.createTask);

router.route('/:id')
  .get(taskController.validateTaskId, taskController.getTaskById)
  .patch(taskController.validateUpdateTask, taskController.updateTask)
  .delete(taskController.validateTaskId, taskController.deleteTask);

module.exports = router;
