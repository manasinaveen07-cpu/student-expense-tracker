function BalanceCard({ balance }) {
  return (
    <div className="card">
      <h2>Total Balance</h2>
      <h3>₹{balance}</h3>
    </div>
  );
}

export default BalanceCard;