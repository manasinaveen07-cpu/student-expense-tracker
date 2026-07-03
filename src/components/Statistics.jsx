function Statistics({ balance, income, expense, transactions }) {
  return (
    <div className="stats-grid">

      <div className="stat-card balance-card">
        <h3>💰 Balance</h3>
        <h2>₹{balance}</h2>
      </div>

      <div className="stat-card income-card">
        <h3>🟢 Income</h3>
        <h2>₹{income}</h2>
      </div>

      <div className="stat-card expense-card">
        <h3>🔴 Expense</h3>
        <h2>₹{expense}</h2>
      </div>

      <div className="stat-card transaction-card">
        <h3>📄 Transactions</h3>
        <h2>{transactions.length}</h2>
      </div>

    </div>
  );
}

export default Statistics;