const Goal = require('../models/Goal');
const User = require('../models/User');

// @desc    Create goal
exports.createGoal = async (req, res) => {
  try {
    const { title, description, category, targetDate, priority } = req.body;

    const goal = new Goal({
      userId: req.userId,
      title,
      description,
      category,
      targetDate,
      priority
    });

    await goal.save();
    res.status(201).json({ message: 'Goal created', goal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all goals
exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.userId }).sort({ targetDate: 1 });
    res.status(200).json({ goals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update goal
exports.updateGoal = async (req, res) => {
  try {
    const { title, description, progress, status, priority } = req.body;

    let goal = await Goal.findById(req.params.id);
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    goal.title = title || goal.title;
    goal.description = description || goal.description;
    goal.progress = progress !== undefined ? progress : goal.progress;
    goal.status = status || goal.status;
    goal.priority = priority || goal.priority;

    if (status === 'completed' && !goal.completedAt) {
      goal.completedAt = new Date();
      
      // Award badges when goal is completed
      const user = await User.findById(req.userId);
      if (user) {
        // Count total completed goals
        const completedGoalsCount = await Goal.countDocuments({
          userId: req.userId,
          status: 'completed'
        });

        // Award badges based on completion count
        if (completedGoalsCount === 1 && !user.badges.includes('Goal Getter')) {
          user.badges.push('Goal Getter');
          badgeEarned = 'Goal Getter';
        }
        if (completedGoalsCount === 3 && !user.badges.includes('Goal Master')) {
          user.badges.push('Goal Master');
          badgeEarned = 'Goal Master';
        }
        if (completedGoalsCount === 5 && !user.badges.includes('Unstoppable')) {
          user.badges.push('Unstoppable');
          badgeEarned = 'Unstoppable';
        }
        if (completedGoalsCount === 10 && !user.badges.includes('Legend')) {
          user.badges.push('Legend');
          badgeEarned = 'Legend';
        }

        // Award points for goal completion
        user.totalPoints += 100;

        await user.save();
      }
    }

    await goal.save();
    res.status(200).json({ message: 'Goal updated', goal, badgeEarned });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add milestone
exports.addMilestone = async (req, res) => {
  try {
    const { title } = req.body;

    const goal = await Goal.findById(req.params.id);
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    goal.milestones.push({
      title,
      completed: false
    });

    await goal.save();
    res.status(200).json({ message: 'Milestone added', goal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Complete milestone
exports.completeMilestone = async (req, res) => {
  try {
    const { milestoneIndex } = req.body;

    const goal = await Goal.findById(req.params.id);
    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    if (goal.milestones[milestoneIndex]) {
      goal.milestones[milestoneIndex].completed = true;
      goal.milestones[milestoneIndex].completedDate = new Date();
      
      // Update goal progress
      const completedCount = goal.milestones.filter(m => m.completed).length;
      goal.progress = Math.round((completedCount / goal.milestones.length) * 100);
    }

    await goal.save();
    res.status(200).json({ message: 'Milestone completed', goal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete goal
exports.deleteGoal = async (req, res) => {
  try {
    await Goal.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Goal deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
