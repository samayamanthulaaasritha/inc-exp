export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
}

export interface Expense {
  id: string;
  userId: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  receiptUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface DashboardStats {
  totalExpenses: number;
  monthlyTotal: number;
  weeklyTotal: number;
  dailyTotal: number;
  categoryBreakdown: { [key: string]: number };
  monthlyTrend: { month: string; total: number }[];
}

export interface Theme {
  mode: 'light' | 'dark';
}