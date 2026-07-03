function Statistics({ balance, income, expense, transactions }) {
  return (
    <div className="stats-grid">

      <div className="stat-card balance">
        <h3>💰 Balance</h3>
        <h1>₹{balance}</h1>
      </div>

      <div className="stat-card income">
        <h3>🟢 Income</h3>
        <h1>₹{income}</h1>
      </div>

      <div className="stat-card expense">
        <h3>🔴 Expense</h3>
        <h1>₹{expense}</h1>
      </div>

      <div className="stat-card total">
        <h3>📄 Transactions</h3>
        <h1>{transactions.length}</h1>
      </div>

    </div>
  );
}

export default Statistics;