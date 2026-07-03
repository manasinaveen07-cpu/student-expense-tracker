function TransactionCount({ transactions }) {
  return (
    <div className="transaction-count">
      <h3>Total Transactions</h3>
      <h1>{transactions.length}</h1>
    </div>
  );
}

export default TransactionCount;