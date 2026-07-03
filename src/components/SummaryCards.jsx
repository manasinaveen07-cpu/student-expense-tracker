function SummaryCards({ income, expense }) {
  return (
    <div className="cards">
      <div className="small-card income">
        <h3>Income</h3>
        <p>₹{income}</p>
      </div>

      <div className="small-card expense">
        <h3>Expense</h3>
        <p>₹{expense}</p>
      </div>
    </div>
  );
}

export default SummaryCards;