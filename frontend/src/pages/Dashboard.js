import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { progressAPI, studyPlanAPI, goalsAPI } from '../api/endpoints';
import Card from '../components/Card';
import Stat from '../components/Stat';
import StudyHoursChart from '../components/StudyHoursChart';
import PerformanceChart from '../components/PerformanceChart';
import SessionTypeDistributionChart from '../components/SessionTypeDistributionChart';
import Loading from '../components/Loading';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import { Flame, Trophy, Zap, Target } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [performanceData, setPerformanceData] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [sessionData, setSessionData] = useState({
    subjectName: '',
    hoursSpent: '',
    topicsCompleted: '',
    mood: 'good',
    sessionType: 'theory',
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, perfRes, sessionsRes, goalsRes] = await Promise.all([
        progressAPI.getDashboardStats(),
        studyPlanAPI.getPerformance(30),
        progressAPI.getAll(30),
        goalsAPI.getAll(),
      ]);

      setDashboardStats(statsRes.data);
      setPerformanceData(perfRes.data.data || []);
      setSessions(sessionsRes.data.progress || []);
      setGoals(goalsRes.data.goals || []);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogSession = async () => {
    if (!sessionData.subjectName || !sessionData.hoursSpent || !sessionData.sessionType) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      const res = await progressAPI.log({
        ...sessionData,
        hoursSpent: parseFloat(sessionData.hoursSpent),
      });
      toast.success('Session logged successfully!');
      
      // Show badge notification if earned
      if (res.data?.userStats?.badgeEarned) {
        toast.success(`🏅 Badge Earned: ${res.data.userStats.badgeEarned}!`, {
          duration: 3000,
        });
      }
      
      setSessionData({
        subjectName: '',
        hoursSpent: '',
        topicsCompleted: '',
        mood: 'good',
        sessionType: 'theory',
      });
      setShowSessionModal(false);
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to log session');
    }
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
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your progress and achieve your goals
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <Stat
              label="Total Points"
              value={dashboardStats?.user?.totalPoints || 0}
              icon={<Zap size={28} />}
              color="primary"
            />
          </motion.div>
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <Stat
              label="Current Streak"
              value={dashboardStats?.user?.currentStreak || 0}
              icon={<Flame size={28} />}
              color="secondary"
              trend={{
                positive: true,
                value: `Longest: ${dashboardStats?.user?.longestStreak || 0}`,
              }}
            />
          </motion.div>
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <Stat
              label="Study Hours"
              value={dashboardStats?.user?.totalStudyHours || 0}
              icon={<Target size={28} />}
              color="success"
            />
          </motion.div>
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <Stat
              label="Today's Hours"
              value={dashboardStats?.todayStats?.hoursSpent || 0}
              icon={<Zap size={28} />}
              color="warning"
            />
          </motion.div>
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <Stat
              label="Badges"
              value={dashboardStats?.user?.badges?.length || 0}
              icon={<Trophy size={28} />}
              color="secondary"
            />
          </motion.div>
        </motion.div>

        {/* Badges */}
        {dashboardStats?.user?.badges?.length > 0 && (
          <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Your Badges
              </h3>
              <div className="flex flex-wrap gap-3">
                {dashboardStats.user.badges.map((badge) => (
                  <Badge key={badge} color="secondary">
                    {badge}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Log Session Button */}
        <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Button onClick={() => setShowSessionModal(true)} size="lg" className="w-full">
            Log Study Session
          </Button>
        </motion.div>

        {/* Charts */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <StudyHoursChart data={performanceData} />
          </motion.div>
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
            <PerformanceChart data={performanceData} />
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <SessionTypeDistributionChart sessions={sessions} />
        </motion.div>

        {/* Session Modal */}
        {showSessionModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Log Study Session
              </h2>

              <Input
                label="Subject Name"
                placeholder="e.g., Mathematics"
                value={sessionData.subjectName}
                onChange={(e) =>
                  setSessionData({ ...sessionData, subjectName: e.target.value })
                }
              />

              <Input
                label="Hours Spent"
                type="number"
                placeholder="e.g., 2.5"
                value={sessionData.hoursSpent}
                onChange={(e) =>
                  setSessionData({
                    ...sessionData,
                    hoursSpent: e.target.value,
                  })
                }
                className="mt-4"
              />

              <Input
                label="Topics Completed"
                placeholder="e.g., Algebra, Calculus"
                value={sessionData.topicsCompleted}
                onChange={(e) =>
                  setSessionData({
                    ...sessionData,
                    topicsCompleted: e.target.value,
                  })
                }
                className="mt-4"
              />

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Session Type
                </label>
                <select
                  value={sessionData.sessionType}
                  onChange={(e) =>
                    setSessionData({ ...sessionData, sessionType: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                >
                  <option value="theory">Theory</option>
                  <option value="practice">Practice</option>
                  <option value="revision">Revision</option>
                  <option value="practical">Practical</option>
                  <option value="calculation">Calculation</option>
                </select>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Mood
                </label>
                <select
                  value={sessionData.mood}
                  onChange={(e) =>
                    setSessionData({ ...sessionData, mood: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                >
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="average">Average</option>
                  <option value="poor">Poor</option>
                </select>
              </div>

              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowSessionModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleLogSession} className="flex-1">
                  Log Session
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
