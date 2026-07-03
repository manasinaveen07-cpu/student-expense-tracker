import { FaWallet, FaArrowDown, FaArrowUp } from "react-icons/fa";

function DashboardCard({ transactions }) {
  const total = transactions.length;

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="dashboard-cards">

      <div className="dashboard-box">
        <FaWallet size={30} />
        <h3>Total Transactions</h3>
        <h2>{total}</h2>
      </div>

      <div className="dashboard-box income">
        <FaArrowDown size={30} />
        <h3>Total Income</h3>
        <h2>₹{income}</h2>
      </div>

      <div className="dashboard-box expense">
        <FaArrowUp size={30} />
        <h3>Total Expense</h3>
        <h2>₹{expense}</h2>
      </div>

    </div>
  );
}

export default DashboardCard;