import React from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Card } from '../ui/Card';
import { useTheme } from '../../context/ThemeContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ExpenseChartProps {
  data: any;
  type: 'bar' | 'line' | 'doughnut';
  title: string;
  height?: number;
}

export const ExpenseChart: React.FC<ExpenseChartProps> = ({
  data,
  type,
  title,
  height = 300,
}) => {
  const { isDark } = useTheme();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: isDark ? '#E2E8F0' : '#334155',
          font: {
            family: 'Inter, sans-serif',
            size: 12,
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
        titleColor: isDark ? '#F1F5F9' : '#0F172A',
        bodyColor: isDark ? '#CBD5E1' : '#475569',
        borderColor: isDark ? '#374151' : '#E2E8F0',
        borderWidth: 1,
        cornerRadius: 12,
        displayColors: true,
      },
    },
    scales: type !== 'doughnut' ? {
      x: {
        grid: {
          color: isDark ? '#374151' : '#F1F5F9',
        },
        ticks: {
          color: isDark ? '#CBD5E1' : '#64748B',
          font: {
            family: 'Inter, sans-serif',
          },
        },
      },
      y: {
        grid: {
          color: isDark ? '#374151' : '#F1F5F9',
        },
        ticks: {
          color: isDark ? '#CBD5E1' : '#64748B',
          font: {
            family: 'Inter, sans-serif',
          },
        },
      },
    } : {},
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return <Bar data={data} options={options} />;
      case 'line':
        return <Line data={data} options={options} />;
      case 'doughnut':
        return <Doughnut data={data} options={options} />;
      default:
        return null;
    }
  };

  return (
    <Card gradient className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-full flex flex-col"
      >
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          {title}
        </h3>
        <div style={{ height }} className="flex-1">
          {renderChart()}
        </div>
      </motion.div>
    </Card>
  );
};