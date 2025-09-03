import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Papa from 'papaparse';
import { Expense } from '../types';
import { format } from 'date-fns';

export const exportToPDF = async (expenses: Expense[], elementId: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: null,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const imgWidth = 190;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
  pdf.save(`expenses-${format(new Date(), 'yyyy-MM-dd')}.pdf`);
};

export const exportToCSV = (expenses: Expense[]) => {
  const csvData = expenses.map(expense => ({
    Title: expense.title,
    Amount: expense.amount,
    Category: expense.category,
    Description: expense.description || '',
    Date: format(expense.date, 'yyyy-MM-dd'),
    'Created At': format(expense.createdAt, 'yyyy-MM-dd HH:mm:ss'),
  }));

  const csv = Papa.unparse(csvData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};