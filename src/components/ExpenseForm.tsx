'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Expense,
  ExpenseCategory,
  ExpenseFormData,
  EXPENSE_CATEGORIES,
  CATEGORY_ICONS,
} from '@/types';

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormData) => void;
  editingExpense?: Expense | null;
  onCancel?: () => void;
}

interface FormErrors {
  amount?: string;
  description?: string;
  date?: string;
}

export function ExpenseForm({
  onSubmit,
  editingExpense,
  onCancel,
}: ExpenseFormProps) {
  const t = useTranslations('form');
  const tCat = useTranslations('categories');
  const tCommon = useTranslations('common');

  const [amount, setAmount] = useState(() => (editingExpense ? editingExpense.amount.toString() : ''));
  const [category, setCategory] = useState<ExpenseCategory>(() => (editingExpense ? editingExpense.category : 'Food'));
  const [description, setDescription] = useState(() => (editingExpense ? editingExpense.description : ''));
  const [date, setDate] = useState<Date>(() => (editingExpense ? new Date(editingExpense.date) : new Date()));
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync form when editing expense changes; schedule updates async to avoid
  // synchronous setState within the effect body.
  useEffect(() => {
    if (!editingExpense) return;
    const amt = editingExpense.amount.toString();
    const cat = editingExpense.category;
    const desc = editingExpense.description;
    const dt = new Date(editingExpense.date);

    const id = window.setTimeout(() => {
      if (amount !== amt) setAmount(amt);
      if (category !== cat) setCategory(cat);
      if (description !== desc) setDescription(desc);
      if (date.valueOf() !== dt.valueOf()) setDate(dt);
    }, 0);

    return () => clearTimeout(id);
  }, [editingExpense, amount, category, description, date]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate amount
    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum)) {
      newErrors.amount = t('validation.amountRequired');
    } else if (amountNum <= 0) {
      newErrors.amount = t('validation.amountPositive');
    } else if (amountNum > 999999999) {
      newErrors.amount = t('validation.amountTooLarge');
    }

    // Validate description
    if (!description.trim()) {
      newErrors.description = t('validation.descriptionRequired');
    } else if (description.length > 200) {
      newErrors.description = t('validation.descriptionTooLong');
    }

    // Validate date
    if (!date) {
      newErrors.date = t('validation.dateRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate a brief delay for UX feedback
    await new Promise((resolve) => setTimeout(resolve, 200));

    onSubmit({
      amount,
      category,
      description: description.trim(),
      date,
    });

    // Reset form if not editing
    if (!editingExpense) {
      setAmount('');
      setCategory('Food');
      setDescription('');
      setDate(new Date());
    }

    setIsSubmitting(false);
  };

  const handleCancel = () => {
    setAmount('');
    setCategory('Food');
    setDescription('');
    setDate(new Date());
    setErrors({});
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Amount Input */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            {t('amount')}
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              $
            </span>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) setErrors({ ...errors, amount: undefined });
              }}
              placeholder={t('amountPlaceholder')}
              step="0.01"
              min="0"
              className={`w-full pl-8 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.amount
                  ? 'border-red-300 bg-red-50'
                  : 'border-gray-300 bg-white'
              }`}
            />
          </div>
          {errors.amount && (
            <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
          )}
        </div>

        {/* Category Select */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            {t('category')}
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-colors"
          >
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_ICONS[cat]} {tCat(cat)}
              </option>
            ))}
          </select>
        </div>

        {/* Description Input */}
        <div className="md:col-span-2">
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            {t('description')}
          </label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description)
                setErrors({ ...errors, description: undefined });
            }}
            placeholder={t('descriptionPlaceholder')}
            maxLength={200}
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.description
                ? 'border-red-300 bg-red-50'
                : 'border-gray-300 bg-white'
            }`}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {description.length}/200 {t('characters')}
          </p>
        </div>

        {/* Date Picker */}
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            {t('date')}
          </label>
          <DatePicker
            id="date"
            selected={date}
            onChange={(newDate: Date | null) => {
              if (newDate) {
                setDate(newDate);
                if (errors.date) setErrors({ ...errors, date: undefined });
              }
            }}
            maxDate={new Date()}
            dateFormat="MMMM d, yyyy"
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.date
                ? 'border-red-300 bg-red-50'
                : 'border-gray-300 bg-white'
            }`}
          />
          {errors.date && (
            <p className="mt-1 text-sm text-red-600">{errors.date}</p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              {editingExpense ? t('updating') : t('adding')}
            </span>
          ) : editingExpense ? (
            t('updateExpense')
          ) : (
            t('addExpense')
          )}
        </button>

        {editingExpense && onCancel && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            {tCommon('cancel')}
          </button>
        )}
      </div>
    </form>
  );
}
