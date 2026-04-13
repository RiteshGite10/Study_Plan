const express = require('express');
const {
  createStudyPlan,
  getStudyPlans,
  getStudyPlan,
  updateStudyPlan,
  deleteStudyPlan,
  getPerformanceAnalysis
} = require('../controllers/studyPlanController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, createStudyPlan);
router.get('/', auth, getStudyPlans);
router.get('/performance', auth, getPerformanceAnalysis);
router.get('/:id', auth, getStudyPlan);
router.put('/:id', auth, updateStudyPlan);
router.delete('/:id', auth, deleteStudyPlan);

module.exports = router;
