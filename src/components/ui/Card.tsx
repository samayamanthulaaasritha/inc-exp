import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  gradient = false,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={`
        relative rounded-2xl p-6 backdrop-blur-sm
        ${gradient 
          ? 'bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70' 
          : 'bg-white/80 dark:bg-slate-800/80'
        }
        border border-white/20 dark:border-slate-700/50
        shadow-xl shadow-black/5 dark:shadow-black/20
        transition-all duration-300
        ${hover ? 'hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/30' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};