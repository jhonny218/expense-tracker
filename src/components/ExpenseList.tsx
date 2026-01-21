'use client';

import { useTranslations } from 'next-intl';
import { Expense, ExpenseFilters as Filters } from '@/types';
import { ExpenseItem } from './ExpenseItem';
import { ExpenseFilters } from './ExpenseFilters';

interface ExpenseListProps {
  expenses: Expense[];
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

export function ExpenseList({
  expenses,
  filters,
  onFiltersChange,
  onEdit,
  onDelete,
  isLoading,
}: ExpenseListProps) {
  const t = useTranslations('expenses');

  if (isLoading) {
    return (
      <div className="space-y-4">
        {/* Skeleton loader */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-4 animate-pulse"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-lg" />
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
              <div className="h-6 bg-gray-200 rounded w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const hasActiveFilters =
    filters.search ||
    filters.category !== 'All' ||
    filters.startDate ||
    filters.endDate;

  return (
    <div className="space-y-4">
      <ExpenseFilters filters={filters} onFiltersChange={onFiltersChange} />

      {expenses.length === 0 ? (
        <div className="text-center py-12 px-4">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            {t('noExpenses')}
          </h3>
          <p className="text-gray-500 text-sm">
            {hasActiveFilters ? t('adjustFilters') : t('noExpensesHint')}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-gray-500">
            {t('showing')} {expenses.length}{' '}
            {expenses.length !== 1 ? t('expensePlural') : t('expense')}
          </p>
          {expenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
