'use client';

import { useTranslations } from 'next-intl';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  ExpenseCategory,
  ExpenseFilters as Filters,
  EXPENSE_CATEGORIES,
  CATEGORY_ICONS,
} from '@/types';

interface ExpenseFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function ExpenseFilters({
  filters,
  onFiltersChange,
}: ExpenseFiltersProps) {
  const t = useTranslations('filters');
  const tCat = useTranslations('categories');

  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, search: value });
  };

  const handleCategoryChange = (value: string) => {
    onFiltersChange({
      ...filters,
      category: value as ExpenseCategory | 'All',
    });
  };

  const handleStartDateChange = (date: Date | null) => {
    onFiltersChange({ ...filters, startDate: date });
  };

  const handleEndDateChange = (date: Date | null) => {
    onFiltersChange({ ...filters, endDate: date });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      category: 'All',
      startDate: null,
      endDate: null,
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.category !== 'All' ||
    filters.startDate ||
    filters.endDate;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={t('searchExpenses')}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          />
        </div>

        {/* Category Filter */}
        <select
          value={filters.category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white min-w-[160px]"
        >
          <option value="All">{tCat('all')}</option>
          {EXPENSE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_ICONS[cat]} {tCat(cat)}
            </option>
          ))}
        </select>
      </div>

      {/* Date Range */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 whitespace-nowrap">{t('from')}</span>
          <DatePicker
            selected={filters.startDate}
            onChange={handleStartDateChange}
            selectsStart
            startDate={filters.startDate ?? undefined}
            endDate={filters.endDate ?? undefined}
            maxDate={filters.endDate ?? new Date()}
            placeholderText={t('startDate')}
            dateFormat="MMM d, yyyy"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-sm w-36"
            isClearable
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 whitespace-nowrap">{t('to')}</span>
          <DatePicker
            selected={filters.endDate}
            onChange={handleEndDateChange}
            selectsEnd
            startDate={filters.startDate ?? undefined}
            endDate={filters.endDate ?? undefined}
            minDate={filters.startDate ?? undefined}
            maxDate={new Date()}
            placeholderText={t('endDate')}
            dateFormat="MMM d, yyyy"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-sm w-36"
            isClearable
          />
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            {t('clearFilters')}
          </button>
        )}
      </div>
    </div>
  );
}
