import React from 'react';
import { motion } from 'framer-motion';

const Badge = ({ children, color = 'primary', size = 'md' }) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <motion.span
      className={`rounded-full font-semibold inline-block ${colorClasses[color]} ${sizeClasses[size]}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
    >
      {children}
    </motion.span>
  );
};

export default Badge;
