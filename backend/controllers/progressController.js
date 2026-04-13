const Progress = require('../models/Progress');
const User = require('../models/User');

// @desc    Log study session
exports.logProgress = async (req, res) => {
  try {
    const { subjectName, hoursSpent, topicsCompleted, performanceScore, mood, distractions, notes, sessionType } = req.body;

    // Use default performance score of 70 if not provided
    const score = performanceScore || 70;
    const pointsEarned = Math.round(hoursSpent * 20 + score);

    const progress = new Progress({
      userId: req.userId,
      subjectName,
      hoursSpent,
      topicsCompleted,
      performanceScore: score,
      mood,
      distractions,
      notes,
      sessionType,
      pointsEarned
    });

    await progress.save();

    // Update user points and study hours
    const user = await User.findById(req.userId);
    user.totalPoints += pointsEarned;
    user.totalStudyHours += hoursSpent;

    // Update streak
    const today = new Date().toDateString();
    const lastStudyDay = user.lastStudyDate?.toDateString();

    if (lastStudyDay !== today) {
      if (lastStudyDay === new Date(Date.now() - 86400000).toDateString()) {
        user.currentStreak += 1;
        user.longestStreak = Math.max(user.currentStreak, user.longestStreak);
      } else {
        user.currentStreak = 1;
      }
      user.lastStudyDate = new Date();
    }

    // Award badges based on achievements
    // Session type badges - one per type
    const sessionTypeBadges = {
      'theory': 'Theory Master',
      'practice': 'Practice Pro',
      'revision': 'Revision Champion',
      'practical': 'Practical Expert',
      'calculation': 'Calculation King'
    };

    if (sessionType && sessionTypeBadges[sessionType]) {
      const badgeName = sessionTypeBadges[sessionType];
      if (!user.badges.includes(badgeName)) {
        user.badges.push(badgeName);
      }
    }

    // Streak badges
    if (user.currentStreak === 7 && !user.badges.includes('Week Warrior')) {
      user.badges.push('Week Warrior');
    }
    if (user.currentStreak === 30 && !user.badges.includes('Month Master')) {
      user.badges.push('Month Master');
    }
    if (user.totalStudyHours >= 100 && !user.badges.includes('Century Club')) {
      user.badges.push('Century Club');
    }

    await user.save();

    res.status(201).json({
      message: 'Progress logged successfully',
      progress,
      userStats: {
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
        badges: user.badges,
        badgeEarned: sessionType && sessionTypeBadges[sessionType] && !user.badges.slice(0, -1).includes(sessionTypeBadges[sessionType]) ? sessionTypeBadges[sessionType] : null
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all progress entries
exports.getProgress = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const progress = await Progress.find({
      userId: req.userId,
      date: { $gte: startDate }
    }).sort({ date: -1 });

    res.status(200).json({ progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    // Get today's progress
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayProgress = await Progress.find({
      userId: req.userId,
      date: { $gte: today }
    });

    const todayHours = todayProgress.reduce((acc, p) => acc + p.hoursSpent, 0);
    const avgPerformance = todayProgress.length > 0
      ? Math.round(todayProgress.reduce((acc, p) => acc + p.performanceScore, 0) / todayProgress.length)
      : 0;

    res.status(200).json({
      user: {
        username: user.username,
        email: user.email,
        profilePic: user.profilePic,
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        badges: user.badges,
        totalStudyHours: user.totalStudyHours,
        theme: user.theme
      },
      todayStats: {
        hoursSpent: todayHours,
        sessionsCompleted: todayProgress.length,
        avgPerformance
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
