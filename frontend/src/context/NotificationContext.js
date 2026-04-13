import React, { createContext, useState, useCallback } from 'react';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      title: 'Study Goal Achieved',
      message: 'You completed your 2-hour study session!',
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: 2,
      type: 'motivation',
      title: 'Great Job!',
      message: 'You have a 7-day study streak. Keep it up!',
      timestamp: new Date(Date.now() - 7200000),
    },
    {
      id: 3,
      type: 'reminder',
      title: 'Study Reminder',
      message: 'Time to study Mathematics! You planned 2 hours today.',
      timestamp: new Date(Date.now() - 10800000),
    },
    {
      id: 4,
      type: 'badge',
      title: 'Badge Earned!',
      message: 'You earned the "Week Warrior" badge!',
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: 5,
      type: 'alert',
      title: 'Goal Deadline',
      message: 'Your "Master Python" goal deadline is in 3 days.',
      timestamp: new Date(Date.now() - 172800000),
    },
  ]);

  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date(),
      ...notification,
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        clearAllNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
