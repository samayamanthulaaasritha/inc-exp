import React from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { Expense } from '../../types';
import { getCategoryColor } from '../../utils/categories';
import { Card } from '../ui/Card';

interface ExpenseCardProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({
  expense,
  onEdit,
  onDelete,
}) => {
  const categoryColor = getCategoryColor(expense.category);

  return (
    <Card hover className="group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: categoryColor }}
            />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {expense.category}
            </span>
          </div>
          
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
            {expense.title}
          </h3>
          
          {expense.description && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              {expense.description}
            </p>
          )}
          
          <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-500">
            <Calendar size={14} />
            <span>{format(expense.date, 'MMM dd, yyyy')}</span>
          </div>
        </div>

        <div className="flex flex-col items-end space-y-3">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-slate-900 dark:text-slate-100"
          >
            ${expense.amount.toFixed(2)}
          </motion.div>

          <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(expense)}
              className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
            >
              <Edit2 size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(expense.id)}
              className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
            >
              <Trash2 size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </Card>
  );
};