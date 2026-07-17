# SpendWise

A React application to add, delete, filter, and total your expenses — with data persisted in Local Storage.

Built as the Week 2 project: React Hooks, Lists, Forms & Local Storage.

## Features
- Add expenses with title, amount, and category (controlled form)
- Delete individual expenses
- Filter expenses by category
- Automatic total calculation (updates with filter)
- Data persists across page reloads via Local Storage
- Clear All button
- Empty state when there are no expenses to show

## Project Structure
```
src/
  components/
    Header.jsx
    ExpenseForm.jsx
    ExpenseList.jsx
    ExpenseItem.jsx
  App.jsx
  App.css
  main.jsx
```

## Getting Started
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Tech
- React + Vite
- useState, useEffect
- Local Storage API
