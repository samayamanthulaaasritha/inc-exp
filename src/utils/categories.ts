import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food & Dining', color: '#FF6B6B', icon: '🍽️' },
  { id: '2', name: 'Transportation', color: '#4ECDC4', icon: '🚗' },
  { id: '3', name: 'Shopping', color: '#45B7D1', icon: '🛍️' },
  { id: '4', name: 'Entertainment', color: '#96CEB4', icon: '🎬' },
  { id: '5', name: 'Bills & Utilities', color: '#FFEAA7', icon: '⚡' },
  { id: '6', name: 'Healthcare', color: '#DDA0DD', icon: '🏥' },
  { id: '7', name: 'Travel', color: '#98D8C8', icon: '✈️' },
  { id: '8', name: 'Education', color: '#F7DC6F', icon: '📚' },
  { id: '9', name: 'Fitness', color: '#BB8FCE', icon: '💪' },
  { id: '10', name: 'Other', color: '#85C1E9', icon: '📝' },
];

export const getCategoryById = (id: string): Category => {
  return DEFAULT_CATEGORIES.find(cat => cat.name === id) || DEFAULT_CATEGORIES[9];
};

export const getCategoryColor = (categoryName: string): string => {
  const category = DEFAULT_CATEGORIES.find(cat => cat.name === categoryName);
  return category?.color || '#85C1E9';
};