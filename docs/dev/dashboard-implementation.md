# Dashboard - Implementation Guide

> **Status**: Production
> **Type**: Full-Stack (Frontend-heavy)
> **Last Updated**: 2026-01-26

## Overview

The Dashboard is the primary analytics view of the Delgon Expense Tracker application. It provides users with real-time financial insights including total spending summaries, monthly trends, category breakdowns, and quick access to recent expenses. The dashboard supports bilingual localization (English/Spanish) and integrates with a cloud export system.

## Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────────┐
│                         ExpenseApp                               │
│  ┌──────────────┐  ┌─────────────────────────────────────────┐  │
│  │    Header    │  │              Dashboard Tab               │  │
│  │  (Tab Nav)   │  │  ┌─────────────────────────────────┐    │  │
│  └──────────────┘  │  │         SummaryCards (4)        │    │  │
│                    │  └─────────────────────────────────┘    │  │
│                    │  ┌──────────────┐ ┌────────────────┐    │  │
│                    │  │ MonthlyTrend │ │ CategoryPie    │    │  │
│                    │  │    Chart     │ │    Chart       │    │  │
│                    │  └──────────────┘ └────────────────┘    │  │
│                    │  ┌─────────────────────────────────┐    │  │
│                    │  │      Recent ExpenseList (5)     │    │  │
│                    │  └─────────────────────────────────┘    │  │
│                    └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │       useExpenses Hook        │
              │  ┌─────────────────────────┐  │
              │  │   expenses[] state      │  │
              │  │   filteredExpenses[]    │  │
              │  │   summary (computed)    │  │
              │  └─────────────────────────┘  │
              └───────────────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │       localStorage            │
              │   key: 'expense-tracker-data' │
              └───────────────────────────────┘
```

### Data Flow

1. **Page Load**: `ExpenseApp` mounts and invokes `useExpenses()` hook
2. **Data Hydration**: Hook reads expenses from localStorage on mount
3. **Summary Calculation**: Hook computes `summary` object with `useMemo`
4. **Component Rendering**: Summary data flows down to `SummaryCards` and `Charts`
5. **User Actions**: Add/edit/delete trigger state updates and localStorage sync
6. **Filter Changes**: `setFilters` updates `filteredExpenses` for display

### Dependencies

**External Libraries:**
- `recharts` v3.1.0 - Chart visualizations
- `date-fns` v4.1.0 - Date manipulation and formatting
- `next-intl` v4.7.0 - Internationalization
- `react-datepicker` v8.3.0 - Date input component
- `uuid` v11.1.0 - Unique ID generation

**Internal Modules:**
- `@/hooks/useExpenses` - State management
- `@/lib/storage` - localStorage persistence
- `@/types/expense` - TypeScript interfaces
- `@/i18n/*` - Localization configuration

## Technical Specifications

### Frontend

**Components:**

| Component | Path | Purpose |
|-----------|------|---------|
| `ExpenseApp` | `src/components/ExpenseApp.tsx` | Main container, tab management |
| `SummaryCards` | `src/components/SummaryCards.tsx` | 4-card metrics display |
| `Charts` | `src/components/Charts.tsx` | Chart wrapper component |
| `MonthlyTrendChart` | `src/components/Charts.tsx` | 6-month bar chart |
| `CategoryPieChart` | `src/components/Charts.tsx` | Donut chart by category |
| `ExpenseList` | `src/components/ExpenseList.tsx` | Recent expenses table |
| `Header` | `src/components/Header.tsx` | Navigation with tabs |

**State Management:**

The dashboard uses React hooks with localStorage persistence. No external state library (Redux/Zustand/Context) is used.

```typescript
// useExpenses hook provides:
{
  expenses: Expense[]              // All expense records
  filteredExpenses: Expense[]      // After applying filters
  summary: ExpenseSummary          // Calculated metrics
  filters: ExpenseFilters          // Current filter state
  addExpense: (data) => void
  updateExpense: (id, data) => void
  deleteExpense: (id) => void
  setFilters: (filters) => void
}
```

**Styling:**

- Tailwind CSS v4 with utility classes
- Custom animations defined in `globals.css`
- Category-specific color scheme via `CATEGORY_COLORS` constant
- Responsive breakpoints: mobile-first with `md:` and `lg:` variants

**Key Files:**
```
src/components/ExpenseApp.tsx      # Main dashboard container
src/components/SummaryCards.tsx    # Summary metrics cards
src/components/Charts.tsx          # Recharts visualizations
src/hooks/useExpenses.ts           # Core state management
src/types/expense.ts               # TypeScript definitions
src/lib/storage.ts                 # localStorage utilities
src/app/globals.css                # Global styles & animations
```

### Data Persistence

**localStorage Schema:**

Key: `expense-tracker-data`
```json
[
  {
    "id": "uuid-string",
    "amount": 49.99,
    "category": "Food",
    "description": "Grocery shopping",
    "date": "2026-01-15T00:00:00.000Z",
    "createdAt": "2026-01-15T10:30:00.000Z",
    "updatedAt": "2026-01-15T10:30:00.000Z"
  }
]
```

## Implementation Details

### Core Logic

**Summary Calculation (`useExpenses.ts:45-90`):**

```typescript
const summary = useMemo(() => {
  const now = new Date()
  const monthStart = startOfMonth(now)
  const monthEnd = endOfMonth(now)

  // Total spending
  const totalSpending = expenses.reduce((sum, e) => sum + e.amount, 0)

  // This month's spending
  const monthlySpending = expenses
    .filter(e => isWithinInterval(parseISO(e.date), { start: monthStart, end: monthEnd }))
    .reduce((sum, e) => sum + e.amount, 0)

  // Category breakdown
  const categoryBreakdown = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {})

  // 6-month trend
  const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
    const month = subMonths(now, 5 - i)
    const monthExpenses = expenses.filter(e =>
      format(parseISO(e.date), 'yyyy-MM') === format(month, 'yyyy-MM')
    )
    return {
      month: format(month, 'MMM'),
      amount: monthExpenses.reduce((sum, e) => sum + e.amount, 0)
    }
  })

  return { totalSpending, monthlySpending, averageExpense, categoryBreakdown, monthlyTrend }
}, [expenses])
```

**Top Category Determination:**

The top spending category is derived from `categoryBreakdown`:
```typescript
const topCategory = Object.entries(summary.categoryBreakdown)
  .sort(([, a], [, b]) => b - a)[0]?.[0] || 'None'
```

### Error Handling

- **Empty State**: Components display "No data" messages when expenses array is empty
- **localStorage Errors**: Silently caught with fallback to empty array
- **Invalid Dates**: `parseISO` handles malformed dates gracefully
- **Missing Categories**: Default to 'Other' category

### Performance

**Optimizations:**
- `useMemo` for summary calculations (prevents recalculation on unrelated re-renders)
- `useCallback` for event handlers passed to child components
- Recharts `ResponsiveContainer` for efficient chart resizing
- Only 5 recent expenses shown on dashboard (full list on Expenses tab)

**Bundle Considerations:**
- Recharts tree-shakes unused chart types
- date-fns uses ESM for optimal dead code elimination

## Type Definitions

**`src/types/expense.ts`:**

```typescript
export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other'

export interface Expense {
  id: string
  amount: number
  category: ExpenseCategory
  description: string
  date: string           // ISO 8601 format
  createdAt: string
  updatedAt: string
}

export interface ExpenseSummary {
  totalSpending: number
  monthlySpending: number
  averageExpense: number
  expenseCount: number
  categoryBreakdown: Record<ExpenseCategory, number>
  monthlyTrend: Array<{ month: string; amount: number }>
}

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#22c55e',
  Transportation: '#3b82f6',
  Entertainment: '#a855f7',
  Shopping: '#f97316',
  Bills: '#ef4444',
  Other: '#6b7280'
}

export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Food: '🍔',
  Transportation: '🚗',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Bills: '📄',
  Other: '📦'
}
```

## Internationalization

**Supported Locales:** English (`en`), Spanish (`es`)

**Dashboard Translation Keys (`messages/[locale].json`):**

```json
{
  "dashboard": {
    "title": "Dashboard",
    "subtitle": "Track your expenses and spending habits",
    "totalSpending": "Total Spending",
    "thisMonth": "This Month",
    "averageExpense": "Average Expense",
    "topCategory": "Top Category",
    "recentExpenses": "Recent Expenses",
    "viewAll": "View All",
    "monthlyTrend": "Monthly Trend",
    "categoryBreakdown": "Category Breakdown",
    "noSpendingData": "No spending data to display"
  }
}
```

**Usage in Components:**
```typescript
import { useTranslations } from 'next-intl'

function SummaryCards() {
  const t = useTranslations('dashboard')
  return <h3>{t('totalSpending')}</h3>
}
```

## Configuration

### Environment Variables

No environment variables required. All data is client-side with localStorage.

### Feature Configuration

Category colors and icons can be modified in `src/types/expense.ts`:

```typescript
export const CATEGORY_COLORS = {
  Food: '#22c55e',        // Green
  Transportation: '#3b82f6', // Blue
  // ... customize as needed
}
```

## Testing

### Manual Testing

**Dashboard Load:**
1. Navigate to `/` or `/en`
2. Verify 4 summary cards display
3. Verify charts render (or show empty state)
4. Verify recent expenses list appears

**Summary Calculation:**
1. Add expense with known amount
2. Verify "Total Spending" updates
3. Add expense dated this month
4. Verify "This Month" updates correctly

**Chart Verification:**
1. Add expenses across multiple categories
2. Verify pie chart shows correct proportions
3. Add expenses in different months
4. Verify bar chart shows 6-month trend

**Localization:**
1. Click language switcher to Spanish
2. Verify all dashboard labels translate
3. Switch back to English
4. Verify restoration

## Monitoring & Logging

**Client-Side Only:** No server-side logging. Browser DevTools for debugging.

**Key State to Monitor:**
- `localStorage.getItem('expense-tracker-data')` - Persisted expenses
- React DevTools for component state inspection

## Maintenance

### Known Limitations

1. **No Server Persistence**: Data exists only in browser localStorage
2. **Single User**: No authentication or multi-user support
3. **No Data Sync**: Changes don't sync across devices/browsers
4. **Chart Library Size**: Recharts adds ~200KB to bundle

### Future Improvements

- Server-side API with database persistence
- User authentication
- Real-time sync across devices
- More chart types (line chart, area chart)
- Custom date range for trend analysis
- Export chart images

## Related Documentation

- [Cloud Export Implementation](./cloud-export-implementation.md) *(planned)*
- [Expense Management](./expense-management-implementation.md) *(planned)*

## Changelog

- **2026-01-26**: Initial documentation created
- **Earlier**: Dashboard feature implemented with summary cards, charts, and recent expenses

---
**Questions?** Open an issue in the project repository.
