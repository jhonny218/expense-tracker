'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  Expense,
  ExpenseCategory,
  ExpenseFilters,
  ExpenseFormData,
  ExpenseSummary,
  EXPENSE_CATEGORIES,
} from '@/types';
import {
  getExpenses,
  saveExpenses,
  deleteExpense as deleteExpenseFromStorage,
} from '@/lib/storage';
import {
  startOfMonth,
  endOfMonth,
  parseISO,
  isWithinInterval,
  format,
  subMonths,
} from 'date-fns';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<ExpenseFilters>({
    search: '',
    category: 'All',
    startDate: null,
    endDate: null,
  });

  // Load expenses from localStorage on mount
  useEffect(() => {
    const loadedExpenses = getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  // Add a new expense
  const addExpense = useCallback((formData: ExpenseFormData) => {
    const newExpense: Expense = {
      id: uuidv4(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      date: formData.date.toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setExpenses((prev) => {
      const updated = [newExpense, ...prev];
      saveExpenses(updated);
      return updated;
    });

    return newExpense;
  }, []);

  // Update an existing expense
  const updateExpense = useCallback(
    (id: string, formData: Partial<ExpenseFormData>) => {
      setExpenses((prev) => {
        const updated = prev.map((expense) => {
          if (expense.id !== id) return expense;

          return {
            ...expense,
            ...(formData.amount !== undefined && {
              amount: parseFloat(formData.amount),
            }),
            ...(formData.category !== undefined && {
              category: formData.category,
            }),
            ...(formData.description !== undefined && {
              description: formData.description,
            }),
            ...(formData.date !== undefined && {
              date: formData.date.toISOString(),
            }),
            updatedAt: new Date().toISOString(),
          };
        });
        saveExpenses(updated);
        return updated;
      });
    },
    []
  );

  // Delete an expense
  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => {
      const updated = deleteExpenseFromStorage(id);
      return updated;
    });
  }, []);

  // Filtered expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          expense.description.toLowerCase().includes(searchLower) ||
          expense.category.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category !== 'All' && expense.category !== filters.category) {
        return false;
      }

      // Date range filter
      const expenseDate = parseISO(expense.date);
      if (filters.startDate && filters.endDate) {
        if (
          !isWithinInterval(expenseDate, {
            start: filters.startDate,
            end: filters.endDate,
          })
        ) {
          return false;
        }
      } else if (filters.startDate) {
        if (expenseDate < filters.startDate) return false;
      } else if (filters.endDate) {
        if (expenseDate > filters.endDate) return false;
      }

      return true;
    });
  }, [expenses, filters]);

  // Calculate summary statistics
  const summary: ExpenseSummary = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const totalSpending = expenses.reduce((sum, e) => sum + e.amount, 0);

    const monthlyExpenses = expenses.filter((e) => {
      const date = parseISO(e.date);
      return isWithinInterval(date, { start: monthStart, end: monthEnd });
    });
    const monthlySpending = monthlyExpenses.reduce(
      (sum, e) => sum + e.amount,
      0
    );

    const averageExpense =
      expenses.length > 0 ? totalSpending / expenses.length : 0;

    // Category breakdown
    const categoryBreakdown = EXPENSE_CATEGORIES.reduce(
      (acc, category) => {
        acc[category] = expenses
          .filter((e) => e.category === category)
          .reduce((sum, e) => sum + e.amount, 0);
        return acc;
      },
      {} as Record<ExpenseCategory, number>
    );

    // Monthly trend (last 6 months)
    const monthlyTrend: { month: string; amount: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(now, i);
      const mStart = startOfMonth(monthDate);
      const mEnd = endOfMonth(monthDate);
      const monthExpenses = expenses.filter((e) => {
        const date = parseISO(e.date);
        return isWithinInterval(date, { start: mStart, end: mEnd });
      });
      const amount = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
      monthlyTrend.push({
        month: format(monthDate, 'MMM'),
        amount,
      });
    }

    return {
      totalSpending,
      monthlySpending,
      averageExpense,
      expenseCount: expenses.length,
      categoryBreakdown,
      monthlyTrend,
    };
  }, [expenses]);

  return {
    expenses,
    filteredExpenses,
    isLoading,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense,
    summary,
  };
}
