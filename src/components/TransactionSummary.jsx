function TransactionSummary({ transactions }) {
  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((e) => e.amount))
      : 0;

  const averageExpense =
    expenses.length > 0
      ? (
          expenses.reduce(
            (sum, item) => sum + item.amount,
            0
          ) / expenses.length
        ).toFixed(2)
      : 0;

  return (
    <div className="summary-card">
      <h2>📊 Transaction Summary</h2>

      <p>
        <strong>Total Transactions:</strong>{" "}
        {transactions.length}
      </p>

      <p>
        <strong>Highest Expense:</strong> ₹
        {highestExpense}
      </p>

      <p>
        <strong>Average Expense:</strong> ₹
        {averageExpense}
      </p>
    </div>
  );
}

export default TransactionSummary;