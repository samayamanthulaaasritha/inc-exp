import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, Calendar } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import { calculateDashboardStats } from '../utils/dashboard';
import { ExpenseChart } from '../components/dashboard/ExpenseChart';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { exportToCSV, exportToPDF } from '../utils/exports';
import { getCategoryColor } from '../utils/categories';

export const Reports: React.FC = () => {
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
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: '#10B981',
        borderWidth: 2,
        borderRadius: 8,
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

  const handleExportCSV = () => {
    exportToCSV(expenses);
  };

  const handleExportPDF = async () => {
    await exportToPDF(expenses, 'reports-container');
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
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Reports & Analytics
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Detailed insights into your spending patterns
          </p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="secondary"
            onClick={handleExportCSV}
            leftIcon={<Download size={20} />}
          >
            Export CSV
          </Button>
          <Button
            variant="secondary"
            onClick={handleExportPDF}
            leftIcon={<Download size={20} />}
          >
            Export PDF
          </Button>
        </div>
      </div>

      <div id="reports-container" className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card gradient>
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Total Expenses
              </h3>
              <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                ${stats.totalExpenses.toFixed(2)}
              </p>
            </div>
          </Card>

          <Card gradient>
            <div className="text-center">
              <Calendar className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
                This Month
              </h3>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                ${stats.monthlyTotal.toFixed(2)}
              </p>
            </div>
          </Card>

          <Card gradient>
            <div className="text-center">
              <Calendar className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
                This Week
              </h3>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                ${stats.weeklyTotal.toFixed(2)}
              </p>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ExpenseChart
            data={monthlyChartData}
            type="bar"
            title="Monthly Spending Trend"
            height={400}
          />
          <ExpenseChart
            data={categoryChartData}
            type="doughnut"
            title="Spending by Category"
            height={400}
          />
        </div>

        <Card gradient>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-6">
            Category Breakdown
          </h3>
          <div className="space-y-4">
            {Object.entries(stats.categoryBreakdown)
              .sort(([,a], [,b]) => b - a)
              .map(([category, amount]) => {
                const percentage = (amount / stats.totalExpenses) * 100;
                return (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: getCategoryColor(category) }}
                      />
                      <span className="text-slate-700 dark:text-slate-300">{category}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        ${amount.toFixed(2)}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-500">
                        {percentage.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};