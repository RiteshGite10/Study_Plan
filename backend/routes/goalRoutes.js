const express = require('express');
const {
  createGoal,
  getGoals,
  updateGoal,
  addMilestone,
  completeMilestone,
  deleteGoal
} = require('../controllers/goalController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, createGoal);
router.get('/', auth, getGoals);
router.put('/:id', auth, updateGoal);
router.post('/:id/milestone', auth, addMilestone);
router.put('/:id/milestone', auth, completeMilestone);
router.delete('/:id', auth, deleteGoal);

module.exports = router;
