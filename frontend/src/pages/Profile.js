import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../utils/hooks';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import { User, Mail, Flame, Zap, Trophy, Target } from 'lucide-react';
import toast from 'react-hot-toast';
import { authAPI } from '../api/endpoints';

const Profile = () => {
  const { user, updateUserProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [userStats, setUserStats] = useState(null);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
  });

  useEffect(() => {
    // Fetch fresh user data on mount
    const fetchUserData = async () => {
      try {
        const res = await authAPI.getCurrentUser();
        setUserStats(res.data.user);
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }
    };
    
    fetchUserData();
  }, []);

  const handleUpdateProfile = async () => {
    try {
      const res = await authAPI.updateProfile({
        username: formData.username,
      });
      updateUserProfile(res.data.user);
      setUserStats(res.data.user);
      toast.success('Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  // Use userStats if available, fallback to user from context
  const displayUser = userStats || user;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Manage your profile and view your statistics
          </p>

          {/* Profile Header */}
          <Card className="mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-3xl font-bold">
                  {displayUser?.username?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {displayUser?.username}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 flex items-center mt-1">
                    <Mail size={16} className="mr-2" />
                    {displayUser?.email}
                  </p>
                </div>
              </div>
              {!editing && (
                <Button onClick={() => setEditing(true)}>Edit Profile</Button>
              )}
            </div>
          </Card>

          {/* Edit Form */}
          {editing && (
            <Card className="mb-6">
              <Input
                label="Username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />

              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      username: displayUser?.username || '',
                      email: displayUser?.email || '',
                    });
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleUpdateProfile} className="flex-1">
                  Save Changes
                </Button>
              </div>
            </Card>
          )}

          {/* Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            <motion.div
              className="opacity-0"
              initial={{ y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Zap size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Points</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {displayUser?.totalPoints || 0}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Flame size={24} className="text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {displayUser?.currentStreak || 0} days
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange/10 rounded-lg flex items-center justify-center">
                    <Flame size={24} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Longest Streak</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {displayUser?.longestStreak || 0} days
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <Target size={24} className="text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Study Hours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {(displayUser?.totalStudyHours || 0).toFixed(1)}h
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Badges */}
          {displayUser?.badges && displayUser.badges.length > 0 && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Trophy className="mr-2" />
                Badges ({displayUser.badges.length})
              </h3>
              <div className="flex flex-wrap gap-3">
                {displayUser.badges.map((badge) => (
                  <Badge key={badge} color="secondary">
                    {badge}
                  </Badge>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
