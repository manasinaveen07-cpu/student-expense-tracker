function TransactionForm({
  amount,
  setAmount,
  description,
  setDescription,
  category,
  setCategory,
  type,
  setType,
  handleTransaction,
  editId,
}) {
  return (
    <div className="form-card">
      <h2>
        {editId ? "Edit Transaction" : "Add New Transaction"}
      </h2>

      <input
        type="number"
        placeholder="💰 Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="text"
        placeholder="📝 Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Education</option>
        <option>Entertainment</option>
      </select>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button onClick={handleTransaction}>
        {editId ? "💾 Update Transaction" : "➕ Add Transaction"}
      </button>
    </div>
  );
}

export default TransactionForm;