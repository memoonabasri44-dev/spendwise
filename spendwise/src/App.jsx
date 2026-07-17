import { useState, useEffect } from "react";
import Header from "./components/Header";
import ExpenseForm, { CATEGORIES } from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

const STORAGE_KEY = "expense-tracker-expenses";

function App() {
  // Thursday: load from Local Storage on first render
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [filterCategory, setFilterCategory] = useState("All");

  // Thursday: persist to Local Storage whenever expenses change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  function handleAddExpense(newExpense) {
    setExpenses((prev) => [newExpense, ...prev]);
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }

  function handleClearAll() {
    setExpenses([]);
  }

  // Friday: derived state - filtering
  const filteredExpenses =
    filterCategory === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filterCategory);

  // Friday: derived state - total calculation
  const totalAmount = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="app">
      <Header />

      <main className="container">
        <ExpenseForm onAddExpense={handleAddExpense} />

        <div className="toolbar">
          <div className="filter-group">
            <label htmlFor="filter">Filter by category:</label>
            <select
              id="filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="All">All</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button className="clear-btn" onClick={handleClearAll}>
            Clear All
          </button>
        </div>

        <div className="total-card">
          <span>Total {filterCategory !== "All" ? `(${filterCategory})` : ""}</span>
          <strong>${totalAmount.toFixed(2)}</strong>
        </div>

        <ExpenseList expenses={filteredExpenses} onDelete={handleDeleteExpense} />
      </main>
    </div>
  );
}

export default App;
