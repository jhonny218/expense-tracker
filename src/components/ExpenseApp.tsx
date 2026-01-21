'use client';

import { useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { useExpenses } from '@/hooks';
import { Expense, ExpenseFormData } from '@/types';
import { Header } from './Header';
import { SummaryCards } from './SummaryCards';
import { Charts } from './Charts';
import { ExpenseForm } from './ExpenseForm';
import { ExpenseList } from './ExpenseList';
import { ExportButton } from './ExportButton';
import { Modal } from './Modal';

export function ExpenseApp() {
  const t = useTranslations();

  const {
    expenses,
    filteredExpenses,
    isLoading,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense,
    summary,
  } = useExpenses();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses'>(
    'dashboard'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleAddExpense = useCallback(
    (formData: ExpenseFormData) => {
      addExpense(formData);
      setIsModalOpen(false);
      setSuccessMessage(t('expenses.expenseAdded'));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    },
    [addExpense, t]
  );

  const handleUpdateExpense = useCallback(
    (formData: ExpenseFormData) => {
      if (editingExpense) {
        updateExpense(editingExpense.id, formData);
        setEditingExpense(null);
        setIsModalOpen(false);
        setSuccessMessage(t('expenses.expenseUpdated'));
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    },
    [editingExpense, updateExpense, t]
  );

  const handleEditClick = useCallback((expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setEditingExpense(null);
  }, []);

  const handleDeleteExpense = useCallback(
    (id: string) => {
      deleteExpense(id);
    },
    [deleteExpense]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in">
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <svg
              className="w-5 h-5 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="font-medium">{successMessage}</span>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' ? (
          <div className="space-y-6">
            {/* Dashboard Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {t('dashboard.title')}
                </h2>
                <p className="text-gray-500 mt-1">{t('dashboard.subtitle')}</p>
              </div>
              <div className="flex items-center gap-3">
                <ExportButton expenses={expenses} />
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  {t('expenses.addExpense')}
                </button>
              </div>
            </div>

            {/* Summary Cards */}
            <SummaryCards summary={summary} isLoading={isLoading} />

            {/* Charts */}
            <Charts summary={summary} isLoading={isLoading} />

            {/* Recent Expenses */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {t('dashboard.recentExpenses')}
                </h3>
                <button
                  onClick={() => setActiveTab('expenses')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  {t('dashboard.viewAll')}
                </button>
              </div>
              <ExpenseList
                expenses={filteredExpenses.slice(0, 5)}
                filters={filters}
                onFiltersChange={setFilters}
                onEdit={handleEditClick}
                onDelete={handleDeleteExpense}
                isLoading={isLoading}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Expenses Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {t('expenses.title')}
                </h2>
                <p className="text-gray-500 mt-1">{t('expenses.subtitle')}</p>
              </div>
              <div className="flex items-center gap-3">
                <ExportButton expenses={filteredExpenses} />
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  {t('expenses.addExpense')}
                </button>
              </div>
            </div>

            {/* Expense List */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <ExpenseList
                expenses={filteredExpenses}
                filters={filters}
                onFiltersChange={setFilters}
                onEdit={handleEditClick}
                onDelete={handleDeleteExpense}
                isLoading={isLoading}
              />
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Expense Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={editingExpense ? t('expenses.editExpense') : t('expenses.addNew')}
      >
        <ExpenseForm
          onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
          editingExpense={editingExpense}
          onCancel={handleModalClose}
        />
      </Modal>
    </div>
  );
}
