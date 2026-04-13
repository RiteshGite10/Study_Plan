const express = require('express');
const {
  logProgress,
  getProgress,
  getDashboardStats
} = require('../controllers/progressController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, logProgress);
router.get('/', auth, getProgress);
router.get('/stats/dashboard', auth, getDashboardStats);

module.exports = router;
