import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { goalsAPI } from '../api/endpoints';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import Loading from '../components/Loading';
import { Trash2, Plus, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { calculateDaysLeft } from '../utils/helpers';

const Goals = () => {
  const [loading, setLoading] = useState(true);
  const [goals, setGoals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'academic',
    targetDate: '',
    priority: 'medium',
  });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await goalsAPI.getAll();
      setGoals(res.data.goals || []);
    } catch (error) {
      toast.error('Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGoal = async () => {
    if (!formData.title || !formData.targetDate) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      await goalsAPI.create(formData);
      toast.success('Goal created successfully!');
      setFormData({
        title: '',
        description: '',
        category: 'academic',
        targetDate: '',
        priority: 'medium',
      });
      setShowModal(false);
      fetchGoals();
    } catch (error) {
      toast.error('Failed to create goal');
    }
  };

  const handleDeleteGoal = async (id) => {
    try {
      await goalsAPI.delete(id);
      toast.success('Goal deleted');
      fetchGoals();
    } catch (error) {
      toast.error('Failed to delete goal');
    }
  };

  const handleCompleteGoal = async (id) => {
    try {
      const res = await goalsAPI.update(id, { status: 'completed' });
      toast.success('Goal completed! 🎉');
      
      // Show badge achievement if earned
      const responseData = res.data || {};
      if (responseData.badgeEarned) {
        toast.success(`🏅 Badge Earned: ${responseData.badgeEarned}!`, {
          duration: 3000,
        });
      }
      
      fetchGoals();
    } catch (error) {
      toast.error('Failed to update goal');
    }
  };

  const getPriorityColor = (priority) => {
    const colors = { low: 'success', medium: 'warning', high: 'danger' };
    return colors[priority] || 'warning';
  };

  const getCategoryColor = (category) => {
    const colors = {
      academic: 'primary',
      skill: 'secondary',
      hobby: 'success',
      health: 'warning',
    };
    return colors[category] || 'primary';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loading />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Goals
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Set and track your learning goals
            </p>
          </div>
          <Button onClick={() => setShowModal(true)} className="space-x-2">
            <Plus size={20} className="inline" />
            <span>New Goal</span>
          </Button>
        </div>

        {/* Goals Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {goals.length > 0 ? (
            goals.map((goal) => (
              <motion.div
                key={goal._id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <Card className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1">
                        {goal.title}
                      </h3>
                      <Badge color={getPriorityColor(goal.priority)} size="sm">
                        {goal.priority}
                      </Badge>
                    </div>
                    <Badge color={getCategoryColor(goal.category)} size="sm" className="mb-3">
                      {goal.category}
                    </Badge>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {goal.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                          Progress
                        </span>
                        <span className="text-xs font-bold text-primary">
                          {goal.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                          animate={{ width: `${goal.progress}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Days Left */}
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {calculateDaysLeft(goal.targetDate) > 0
                        ? `${calculateDaysLeft(goal.targetDate)} days left`
                        : 'Deadline passed'}
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    {goal.status !== 'completed' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCompleteGoal(goal._id)}
                        className="flex-1"
                      >
                        <CheckCircle size={16} className="inline mr-1" />
                        Complete
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteGoal(goal._id)}
                      className="text-red-500 hover:text-red-700 flex-1"
                    >
                      <Trash2 size={16} className="inline mr-1" />
                      Delete
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <Card className="col-span-full text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                No goals yet. Create one to get started!
              </p>
              <Button onClick={() => setShowModal(true)}>Create Your First Goal</Button>
            </Card>
          )}
        </motion.div>

        {/* Goal Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Create New Goal
              </h2>

              <Input
                label="Goal Title"
                placeholder="e.g., Master Python"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />

              <Input
                label="Description"
                placeholder="Describe your goal..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="mt-4"
              />

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                >
                  <option value="academic">Academic</option>
                  <option value="skill">Skill</option>
                  <option value="hobby">Hobby</option>
                  <option value="health">Health</option>
                </select>
              </div>

              <Input
                label="Target Date"
                type="date"
                value={formData.targetDate}
                onChange={(e) =>
                  setFormData({ ...formData, targetDate: e.target.value })
                }
                className="mt-4"
              />

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({ ...formData, priority: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleCreateGoal} className="flex-1">
                  Create
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Goals;
