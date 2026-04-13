import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../utils/hooks';
import Card from '../components/Card';
import Button from '../components/Button';
import { Moon, Sun, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Customize your app experience
          </p>

          {/* Theme Settings */}
          <Card className="mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Dark Mode
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Toggle between light and dark theme
                </p>
              </div>
              <Button
                onClick={toggleTheme}
                variant="outline"
                className="flex items-center space-x-2"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </Button>
            </div>
          </Card>

          {/* Notification Settings */}
          <Card className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Notifications
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Receive reminders and motivational alerts
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                onChange={() =>
                  toast.success('Notification settings updated')
                }
                className="w-6 h-6"
              />
            </div>
          </Card>

          {/* Privacy Settings */}
          <Card className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Privacy & Data
            </h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your data is encrypted and stored securely. We never share your personal
                information with third parties.
              </p>
              <Button variant="outline" size="sm" onClick={() => toast('Data export started')}>
                Export My Data
              </Button>
            </div>
          </Card>

          {/* About */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              About StudyPlan
            </h3>
            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <p>
                <strong>Version:</strong> 1.0.0
              </p>
              <p>
                <strong>Build:</strong> 2024
              </p>
              <p>
                StudyPlan is an AI-based study planner designed to help you achieve your
                learning goals through intelligent planning and progress tracking.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
