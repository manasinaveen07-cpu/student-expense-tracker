import TransactionItem from "./TransactionItem";

function TransactionList({
  transactions,
  deleteTransaction,
  editTransaction,
}) {
  return (
    <>
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <ul>
          {transactions.map((item) => (
            <TransactionItem
              key={item.id}
              item={item}
              deleteTransaction={deleteTransaction}
              editTransaction={editTransaction}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default TransactionList;