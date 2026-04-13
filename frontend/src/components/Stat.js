import React from 'react';
import { motion } from 'framer-motion';

const Stat = ({ label, value, icon, color = 'primary', trend = null }) => {
  const colorClasses = {
    primary: 'bg-gradient-to-br from-primary to-primary/80',
    secondary: 'bg-gradient-to-br from-secondary to-secondary/80',
    success: 'bg-gradient-to-br from-green-500 to-green-600',
    warning: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
  };

  return (
    <motion.div
      className={`${colorClasses[color]} rounded-lg p-6 text-white shadow-lg`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium opacity-90">{label}</p>
          <h3 className="text-3xl font-bold mt-2">{value}</h3>
          {trend && (
            <p className={`text-xs mt-2 ${trend.positive ? 'text-green-200' : 'text-red-200'}`}>
              {trend.positive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        {icon && <div className="opacity-80">{icon}</div>}
      </div>
    </motion.div>
  );
};

export default Stat;
