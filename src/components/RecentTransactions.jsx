function RecentTransactions({ transactions }) {
  const recent = [...transactions]
    .reverse()
    .slice(0, 5);

  return (
    <div className="recent-card">
      <h2>Recent Transactions</h2>

      {recent.length === 0 ? (
        <p>No transactions available.</p>
      ) : (
        recent.map((item) => (
          <div
            key={item.id}
            className="recent-item"
          >
            <div>
              <strong>{item.description}</strong>
              <br />
              <small>{item.category}</small>
            </div>

            <span
              className={
                item.type === "income"
                  ? "income-text"
                  : "expense-text"
              }
            >
              ₹{item.amount}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default RecentTransactions;