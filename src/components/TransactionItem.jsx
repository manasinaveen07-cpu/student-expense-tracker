function TransactionItem({
  item,
  deleteTransaction,
  editTransaction,
}) {
  return (
    <li className="transaction-item">
      <div>
        <strong>
          {item.type === "income"
            ? "💰 Income"
            : "💸 Expense"}
        </strong>

        <br />

        📂 {item.category}

        <br />

        📝 {item.description}

        <br />

        ₹{item.amount}

        <br />

        📅 {item.date} {item.time}
      </div>

      <div className="btn-group">
        <button
          className="edit-btn"
          onClick={() => editTransaction(item)}
        >
          ✏ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTransaction(item.id)}
        >
          🗑 Delete
        </button>
      </div>
    </li>
  );
}

export default TransactionItem;