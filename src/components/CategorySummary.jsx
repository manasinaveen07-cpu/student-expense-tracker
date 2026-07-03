function CategorySummary({ transactions }) {
  const expenseTransactions = transactions.filter(
    (item) => item.type === "expense"
  );

  const categoryTotals = {};

  expenseTransactions.forEach((item) => {
    if (categoryTotals[item.category]) {
      categoryTotals[item.category] += item.amount;
    } else {
      categoryTotals[item.category] = item.amount;
    }
  });

  return (
    <div className="category-summary">
      <h2>Category Wise Expenses</h2>

      {Object.keys(categoryTotals).length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        Object.entries(categoryTotals).map(([category, amount]) => (
          <div key={category} className="category-item">
            <span>{category}</span>
            <strong>₹{amount}</strong>
          </div>
        ))
      )}
    </div>
  );
}

export default CategorySummary;