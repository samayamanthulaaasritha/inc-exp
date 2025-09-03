import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, TrendingUp, Calendar, DollarSign, PieChart } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import { calculateDashboardStats } from '../utils/dashboard';
import { StatsCard } from '../components/dashboard/StatsCard';
import { ExpenseChart } from '../components/dashboard/ExpenseChart';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { getCategoryColor } from '../utils/categories';

interface DashboardProps {
  onAddExpense: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onAddExpense }) => {
  const { expenses, loading } = useExpenses();

  const stats = useMemo(() => {
    return calculateDashboardStats(expenses);
  }, [expenses]);

  const monthlyChartData = {
    labels: stats.monthlyTrend.map(item => item.month),
    datasets: [
      {
        label: 'Monthly Expenses',
        data: stats.monthlyTrend.map(item => item.total),
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const categoryChartData = {
    labels: Object.keys(stats.categoryBreakdown),
    datasets: [
      {
        data: Object.values(stats.categoryBreakdown),
        backgroundColor: Object.keys(stats.categoryBreakdown).map(category => 
          getCategoryColor(category)
        ),
        borderWidth: 0,
      },
    ],
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Your expense overview and insights
          </p>
        </div>
        <Button onClick={onAddExpense} leftIcon={<Plus size={20} />}>
          Add Expense
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Expenses"
          value={`$${stats.totalExpenses.toFixed(2)}`}
          icon={DollarSign}
          gradient
        />
        <StatsCard
          title="This Month"
          value={`$${stats.monthlyTotal.toFixed(2)}`}
          icon={Calendar}
        />
        <StatsCard
          title="This Week"
          value={`$${stats.weeklyTotal.toFixed(2)}`}
          icon={TrendingUp}
        />
        <StatsCard
          title="Today"
          value={`$${stats.dailyTotal.toFixed(2)}`}
          icon={PieChart}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ExpenseChart
          data={monthlyChartData}
          type="line"
          title="Monthly Trend"
          height={350}
        />
        <ExpenseChart
          data={categoryChartData}
          type="doughnut"
          title="Category Breakdown"
          height={350}
        />
      </div>

      {expenses.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <PieChart size={32} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
            No expenses yet
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Start tracking your expenses to see insights and trends
          </p>
          <Button onClick={onAddExpense} leftIcon={<Plus size={20} />}>
            Add Your First Expense
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};