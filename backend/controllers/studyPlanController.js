const StudyPlan = require('../models/StudyPlan');
const Progress = require('../models/Progress');

// @desc    Create study plan
exports.createStudyPlan = async (req, res) => {
  try {
    const { title, description, subjects, startDate, endDate, dailyGoalHours } = req.body;

    const studyPlan = new StudyPlan({
      userId: req.userId,
      title,
      description,
      subjects,
      startDate,
      endDate,
      dailyGoalHours
    });

    await studyPlan.save();
    res.status(201).json({ message: 'Study plan created', studyPlan });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all study plans
exports.getStudyPlans = async (req, res) => {
  try {
    const studyPlans = await StudyPlan.find({ userId: req.userId });
    res.status(200).json({ studyPlans });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single study plan
exports.getStudyPlan = async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findById(req.params.id);
    if (!studyPlan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }
    res.status(200).json({ studyPlan });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update study plan
exports.updateStudyPlan = async (req, res) => {
  try {
    const { title, description, subjects, status, dailyGoalHours } = req.body;
    
    let studyPlan = await StudyPlan.findById(req.params.id);
    if (!studyPlan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }

    studyPlan.title = title || studyPlan.title;
    studyPlan.description = description || studyPlan.description;
    studyPlan.subjects = subjects || studyPlan.subjects;
    studyPlan.status = status || studyPlan.status;
    studyPlan.dailyGoalHours = dailyGoalHours || studyPlan.dailyGoalHours;
    studyPlan.updatedAt = Date.now();

    await studyPlan.save();
    res.status(200).json({ message: 'Study plan updated', studyPlan });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete study plan
exports.deleteStudyPlan = async (req, res) => {
  try {
    await StudyPlan.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Study plan deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get performance analysis
exports.getPerformanceAnalysis = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const progressData = await Progress.find({
      userId: req.userId,
      date: { $gte: startDate }
    }).sort({ date: 1 });

    // Group by date
    const groupedData = {};
    progressData.forEach(p => {
      const dateStr = new Date(p.date).toLocaleDateString();
      if (!groupedData[dateStr]) {
        groupedData[dateStr] = {
          date: dateStr,
          hoursSpent: 0,
          performanceScore: 0,
          distractions: 0,
          count: 0
        };
      }
      groupedData[dateStr].hoursSpent += p.hoursSpent;
      groupedData[dateStr].performanceScore += p.performanceScore;
      groupedData[dateStr].distractions += p.distractions;
      groupedData[dateStr].count += 1;
    });

    // Calculate averages
    Object.keys(groupedData).forEach(key => {
      groupedData[key].performanceScore = Math.round(
        groupedData[key].performanceScore / groupedData[key].count
      );
    });

    const data = Object.values(groupedData);

    res.status(200).json({
      data,
      summary: {
        totalHours: data.reduce((acc, d) => acc + d.hoursSpent, 0),
        avgPerformance: Math.round(
          data.reduce((acc, d) => acc + d.performanceScore, 0) / data.length
        ) || 0,
        totalDistractions: data.reduce((acc, d) => acc + d.distractions, 0)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
