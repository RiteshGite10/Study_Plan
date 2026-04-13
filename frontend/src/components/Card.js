import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', onClick, hover = true }) => {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-all ${hover ? 'hover:shadow-lg' : ''} ${className}`}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;
