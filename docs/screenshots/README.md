# Dashboard Screenshots

This folder contains screenshots for the dashboard documentation.

## Required Screenshots

The following screenshots are needed for the user documentation:

### Dashboard Overview
- [ ] `dashboard-overview.png` - Full dashboard view showing summary cards, charts, and recent expenses

### Summary Cards
- [ ] `dashboard-summary-cards.png` - Close-up of the 4 summary cards with sample data

### Charts
- [ ] `dashboard-charts.png` - Side-by-side view of the bar chart and pie chart

### Recent Expenses
- [ ] `dashboard-recent-expenses.png` - Recent expenses section with edit/delete buttons

## Screenshot Guidelines

1. **Resolution**: Capture at 1920x1080 or higher for clarity
2. **Content**: Use realistic sample data (not lorem ipsum)
3. **Browser**: Hide browser chrome if possible, or use a clean theme
4. **Annotations**: Add numbered callouts or highlights for complex screenshots
5. **Format**: PNG preferred for UI screenshots (lossless quality)

## How to Capture

### Manual Method
1. Navigate to the dashboard
2. Add sample expenses if needed
3. Use browser DevTools (F12) to set viewport size
4. Use screenshot tool (Snipping Tool, macOS Screenshot, or browser extension)
5. Crop to remove unnecessary elements

### Automated Method (if configured)
```bash
npm run capture-screenshots -- --feature=dashboard
```

## File Naming Convention

Use lowercase with hyphens:
- `dashboard-{section}.png` for section screenshots
- `dashboard-step-{N}.png` for step-by-step guides
