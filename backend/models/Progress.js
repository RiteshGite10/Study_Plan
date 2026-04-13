const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  studyPlanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StudyPlan'
  },
  date: {
    type: Date,
    default: Date.now
  },
  subjectName: String,
  hoursSpent: {
    type: Number,
    default: 0
  },
  topicsCompleted: [String],
  performanceScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  notes: String,
  distractions: {
    type: Number,
    default: 0
  },
  mood: {
    type: String,
    enum: ['excellent', 'good', 'average', 'poor'],
    default: 'good'
  },
  sessionType: {
    type: String,
    enum: ['theory', 'practice', 'revision', 'practical', 'calculation'],
    required: true
  },
  pointsEarned: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Progress', progressSchema);
