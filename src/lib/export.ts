import { Expense } from '@/types';
import { format } from 'date-fns';

export function exportToCSV(expenses: Expense[], filename?: string): void {
  if (expenses.length === 0) {
    alert('No expenses to export');
    return;
  }

  // Define CSV headers
  const headers = ['Date', 'Description', 'Category', 'Amount'];

  // Convert expenses to CSV rows
  const rows = expenses.map((expense) => [
    format(new Date(expense.date), 'yyyy-MM-dd'),
    `"${expense.description.replace(/"/g, '""')}"`, // Escape quotes
    expense.category,
    expense.amount.toFixed(2),
  ]);

  // Combine headers and rows
  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join(
    '\n'
  );

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  const defaultFilename = `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  link.setAttribute('href', url);
  link.setAttribute('download', filename || defaultFilename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

export function exportToJSON(expenses: Expense[], filename?: string): void {
  if (expenses.length === 0) {
    alert('No expenses to export');
    return;
  }

  const jsonContent = JSON.stringify(expenses, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  const defaultFilename = `expenses-${format(new Date(), 'yyyy-MM-dd')}.json`;
  link.setAttribute('href', url);
  link.setAttribute('download', filename || defaultFilename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
