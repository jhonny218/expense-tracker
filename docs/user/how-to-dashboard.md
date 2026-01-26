# How to Use the Dashboard

> **Difficulty**: Beginner
> **Time Required**: ~5 minutes to get started
> **Last Updated**: 2026-01-26

## What is the Dashboard?

The Dashboard is your financial command center in the Delgon Expense Tracker. It gives you a quick, visual overview of your spending patterns so you can make smarter money decisions.

### Benefits

- See your total spending at a glance
- Track this month's expenses vs. your overall average
- Identify which categories you spend the most on
- View spending trends over the past 6 months
- Quick access to your most recent expenses

### Requirements

Before you start, make sure you have:
- [ ] A modern web browser (Chrome, Firefox, Safari, Edge)
- [ ] Some expenses added to the tracker (or add your first one!)

## Quick Start

### Step 1: Access the Dashboard

When you open the Delgon Expense Tracker, you land directly on the Dashboard tab.

**To navigate here:**
1. Open the app in your browser
2. Click the **Dashboard** tab in the header (if you're on the Expenses tab)

![Screenshot: Dashboard Overview](../screenshots/dashboard-overview.png)
> **Screenshot placeholder**: Full dashboard view showing summary cards, charts, and recent expenses

### Step 2: Understand the Summary Cards

At the top of the dashboard, you'll see four colorful cards showing key metrics:

| Card | What It Shows |
|------|---------------|
| **Total Spending** (Blue) | The sum of all your expenses ever recorded |
| **This Month** (Green) | How much you've spent in the current calendar month |
| **Average Expense** (Purple) | Your typical expense amount (total / number of expenses) |
| **Top Category** (Orange) | The category where you spend the most money |

![Screenshot: Summary Cards](../screenshots/dashboard-summary-cards.png)
> **Screenshot placeholder**: Close-up of the 4 summary cards with sample data

**Tip**: These numbers update automatically when you add, edit, or delete expenses.

### Step 3: Read the Charts

Below the summary cards, you'll find two visualizations:

**Monthly Trend (Bar Chart)**
- Shows your spending for the last 6 months
- Taller bars = more spending that month
- Helps you spot months where you overspent

**Category Breakdown (Pie Chart)**
- Shows how your spending is divided across categories
- Each slice is color-coded by category
- Percentages show what portion of spending each category represents

![Screenshot: Dashboard Charts](../screenshots/dashboard-charts.png)
> **Screenshot placeholder**: Side-by-side view of the bar chart and pie chart

### Step 4: Review Recent Expenses

At the bottom of the dashboard, you'll see your 5 most recent expenses with:
- Description of the expense
- Category (with color indicator)
- Amount spent
- Date of the expense

**To see all expenses:**
1. Click **View All** or
2. Click the **Expenses** tab in the header

![Screenshot: Recent Expenses](../screenshots/dashboard-recent-expenses.png)
> **Screenshot placeholder**: Recent expenses section with edit/delete buttons

## Common Use Cases

### Use Case 1: Monthly Budget Check

**Situation**: You want to see if you're on track with your monthly budget.

**Solution**:
1. Look at the **This Month** card to see current spending
2. Compare with your budget amount
3. Check the **Category Breakdown** to see where money is going
4. Adjust spending in overweight categories

### Use Case 2: Identify Spending Patterns

**Situation**: You want to understand your spending habits.

**Solution**:
1. Review the **Monthly Trend** chart
2. Look for months with unusually high bars
3. Check the **Top Category** to see your biggest expense area
4. Use the **Category Breakdown** to see the full picture

### Use Case 3: Quick Expense Edit

**Situation**: You notice an incorrect expense in the recent list.

**Solution**:
1. Find the expense in **Recent Expenses**
2. Click the **pencil icon** to edit
3. Make your changes in the form
4. Click **Save**
5. Watch the dashboard metrics update automatically

## Advanced Features

### Cloud Export

For advanced users, the dashboard includes a **Cloud Export Hub** for exporting your data.

**To access it:**
1. Click the cloud icon button in the dashboard header
2. Choose from export templates (Tax Report, Monthly Summary, etc.)
3. Connect cloud services like Google Drive or Dropbox
4. Schedule automatic exports

**When to use it**: Great for tax preparation, sharing with accountants, or backing up your data.

### Language Switching

The dashboard supports English and Spanish.

**To change language:**
1. Look for the language toggle in the header (EN/ES)
2. Click to switch languages
3. All dashboard labels update instantly

## Settings & Customization

Currently, the dashboard displays all data automatically. Settings you can customize:

- **Filters**: On the Expenses tab, filter by category or date range to see specific expense subsets
- **Categories**: When adding expenses, choose from 6 categories: Food, Transportation, Entertainment, Shopping, Bills, Other

## Troubleshooting

### Problem: Dashboard Shows No Data

**Symptoms**: All cards show $0.00 and charts say "No spending data"

**Solution**:
1. You haven't added any expenses yet
2. Click **Add Expense** button
3. Fill in the form and save
4. Dashboard will update with your first expense

### Problem: Charts Not Loading

**Symptoms**: Charts appear blank or don't render

**Solution**:
1. Refresh the page (F5 or Cmd+R)
2. Try a different browser
3. Clear browser cache if issue persists
4. Check browser console for errors (F12 > Console)

### Problem: Numbers Seem Wrong

**Symptoms**: Total spending doesn't match your expectations

**Solution**:
1. Go to **Expenses** tab to see all expenses
2. Check for duplicate entries
3. Check for typos in amounts (e.g., $150 vs $1500)
4. Edit or delete incorrect entries
5. Dashboard recalculates automatically

### Problem: Language Not Changing

**Symptoms**: Clicking EN/ES doesn't change dashboard text

**Solution**:
1. Wait a moment - the page needs to reload
2. Check your browser allows cookies/localStorage
3. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## Best Practices

- **Do**: Add expenses as soon as you make them for accurate tracking
- **Do**: Use specific descriptions so you remember what expenses were for
- **Do**: Choose the correct category for better breakdown insights
- **Don't**: Leave the description field empty
- **Don't**: Forget to save after editing an expense

## FAQs

**Q: How far back does the Monthly Trend chart go?**
A: The chart shows the last 6 months, rolling forward each month.

**Q: Can I see trends for more than 6 months?**
A: Currently no, but all your historical data is preserved. You can export to CSV/JSON for custom analysis.

**Q: Is my data saved if I close the browser?**
A: Yes! All data is saved in your browser's local storage. However, it won't sync to other devices or browsers.

**Q: Can I change the category colors?**
A: Not through the UI currently. This would require code changes.

**Q: How do I delete all my data and start fresh?**
A: Go to the Expenses tab and delete each expense individually, or clear your browser's localStorage for this site.

## Related Guides

Learn more about related features:
- [How to Manage Expenses](./how-to-expenses.md) *(coming soon)* - Adding, editing, and deleting expenses
- [How to Export Data](./how-to-export.md) *(coming soon)* - Using the Cloud Export Hub
- [How to Filter Expenses](./how-to-filters.md) *(coming soon)* - Using search and filters

## Need More Help?

- **Developer Documentation**: [Dashboard Implementation](../dev/dashboard-implementation.md)
- **Report a Bug**: Open an issue in the project repository

---
**Was this guide helpful?** Your feedback helps us improve the documentation.
