function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="expense-item">
      <div className="expense-info">
        <span className="expense-title">{expense.title}</span>
        <span className="expense-category">{expense.category}</span>
      </div>
      <div className="expense-actions">
        <span className="expense-amount">${expense.amount.toFixed(2)}</span>
        <button className="delete-btn" onClick={() => onDelete(expense.id)}>
          ✕
        </button>
      </div>
    </li>
  );
}

export default ExpenseItem;
