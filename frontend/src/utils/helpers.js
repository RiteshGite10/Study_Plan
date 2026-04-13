export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const calculateDaysLeft = (targetDate) => {
  const today = new Date();
  const target = new Date(targetDate);
  const diffTime = target - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getProgressPercentage = (current, total) => {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
};

export const getGoalStatus = (progress) => {
  if (progress === 0) return 'Not Started';
  if (progress === 100) return 'Completed';
  return 'In Progress';
};

export const getColorForPerformance = (score) => {
  if (score >= 80) return '#10b981'; // green
  if (score >= 60) return '#f59e0b'; // amber
  return '#ef4444'; // red
};

export const getColorForStreak = (streak) => {
  if (streak >= 30) return '#6366f1'; // indigo
  if (streak >= 7) return '#8b5cf6'; // violet
  if (streak >= 1) return '#f59e0b'; // amber
  return '#d1d5db'; // gray
};
