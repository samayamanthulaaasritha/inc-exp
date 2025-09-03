import { Expense } from '../types';
import { startOfWeek, startOfMonth, startOfDay, subMonths, format } from 'date-fns';

export const calculateDashboardStats = (expenses: Expense[]) => {
  const now = new Date();
  const todayStart = startOfDay(now);
  const weekStart = startOfWeek(now);
  const monthStart = startOfMonth(now);

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const dailyTotal = expenses
    .filter(expense => expense.date >= todayStart)
    .reduce((sum, expense) => sum + expense.amount, 0);

  const weeklyTotal = expenses
    .filter(expense => expense.date >= weekStart)
    .reduce((sum, expense) => sum + expense.amount, 0);

  const monthlyTotal = expenses
    .filter(expense => expense.date >= monthStart)
    .reduce((sum, expense) => sum + expense.amount, 0);

  const categoryBreakdown = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as { [key: string]: number });

  // Monthly trend for last 6 months
  const monthlyTrend = [];
  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const monthStart = startOfMonth(monthDate);
    const nextMonthStart = startOfMonth(subMonths(now, i - 1));
    
    const monthExpenses = expenses.filter(
      expense => expense.date >= monthStart && expense.date < nextMonthStart
    );
    
    const total = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    monthlyTrend.push({
      month: format(monthDate, 'MMM yyyy'),
      total,
    });
  }

  return {
    totalExpenses,
    dailyTotal,
    weeklyTotal,
    monthlyTotal,
    categoryBreakdown,
    monthlyTrend,
  };
};