import "./App.css";
import { useState, useEffect } from "react";

import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import SearchBar from "./components/SearchBar";
import Statistics from "./components/Statistics";
import ExpensePieChart from "./components/ExpensePieChart";
import MonthlyBarChart from "./components/MonthlyBarChart";
import BudgetCard from "./components/BudgetCard";
import CategoryFilter from "./components/CategoryFilter";
import TransactionSummary from "./components/TransactionSummary";
import ExportPDF from "./components/ExportPDF";
import DashboardCard from "./components/DashboardCard";
import CategorySummary from "./components/CategorySummary";
import TransactionCount from "./components/TransactionCount";
import RecentTransactions from "./components/RecentTransactions";
import Footer from "./components/Footer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

const [balance, setBalance] = useState(0);
const [income, setIncome] = useState(0);
const [expense, setExpense] = useState(0);

const [budget, setBudget] = useState(30000);
const [amount, setAmount] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState("Food");
const [type, setType] = useState("income");

const [transactions, setTransactions] = useState([]);
const [search, setSearch] = useState("");
const [filterCategory, setFilterCategory] = useState("All");
const [sortBy, setSortBy] = useState("latest");
const [darkMode, setDarkMode] = useState(false);
const [editId, setEditId] = useState(null);

 useEffect(() => {
  const savedTransactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

  setTransactions(savedTransactions);
}, []);

const handleTransaction = () => {
  if (amount === "") {
    toast.error("Please enter amount");
    return;
  }

  const value = Number(amount);

  // ================= EDIT TRANSACTION =================
  if (editId !== null) {
    const updatedTransactions = transactions.map((item) =>
      item.id === editId
        ? {
            ...item,
            amount: value,
            description,
            category,
            type,
          }
        : item
    );

    setTransactions(updatedTransactions);
    localStorage.setItem(
      "transactions",
      JSON.stringify(updatedTransactions)
    );

    // Recalculate totals
    let totalIncome = 0;
    let totalExpense = 0;

    updatedTransactions.forEach((item) => {
      if (item.type === "income") {
        totalIncome += Number(item.amount);
      } else {
        totalExpense += Number(item.amount);
      }
    });

    toast.success("Transaction Updated!");

    setEditId(null);
    setAmount("");
    setDescription("");
    setCategory("Food");
    setType("income");

    return;
  }

  // ================= ADD TRANSACTION =================
  const newTransaction = {
    id: Date.now(),
    amount: value,
    description,
    category,
    type,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  };

  const updatedTransactions = [...transactions, newTransaction];

  setTransactions(updatedTransactions);

  localStorage.setItem(
    "transactions",
    JSON.stringify(updatedTransactions)
  );

  if (type === "income") {
    setIncome((prev) => prev + value);
    setBalance((prev) => prev + value);
  } else {
    setExpense((prev) => prev + value);
    setBalance((prev) => prev - value);
  }

  toast.success("Transaction Added Successfully!");

  setAmount("");
  setDescription("");
  setCategory("Food");
  setType("income");
};

  const deleteTransaction = (id) => {
    const transaction = transactions.find((item) => item.id === id);

    if (!transaction) return;

    if (transaction.type === "income") {
      setIncome((prev) => prev - transaction.amount);
      setBalance((prev) => prev - transaction.amount);
    } else {
      setExpense((prev) => prev - transaction.amount);
      setBalance((prev) => prev + transaction.amount);
    }
      const updatedTransactions = transactions.filter(
      (item) => item.id !== id
    );

    setTransactions(updatedTransactions);

    localStorage.setItem(
      "transactions",
      JSON.stringify(updatedTransactions)
    );
    toast.success("Transaction Deleted Successfully!");
  };
  const clearTransactions = () => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete all transactions?"
  );

  if (!confirmDelete) return;

  setTransactions([]);
  setIncome(0);
  setExpense(0);
  setBalance(0);

  localStorage.removeItem("transactions");

  toast.success("All transactions deleted!");
};
  const editTransaction = (item) => {
  setEditId(item.id);

  setAmount(item.amount);
  setDescription(item.description);
  setCategory(item.category);
  setType(item.type);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  // ✅ Export CSV
  const exportCSV = () => {
    if (transactions.length === 0) {
      toast.info("No transactions available!");
      return;
    }

    const headers = [
      "Type",
      "Category",
      "Description",
      "Amount",
      "Date",
      "Time",
    ];

    const rows = transactions.map((item) => [
      item.type,
      item.category,
      item.description,
      item.amount,
      item.date,
      item.time,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions.csv";
    link.click();

    window.URL.revokeObjectURL(url);
  };

  let filteredTransactions = transactions.filter((item) => {
  const text = search.toLowerCase();

  const matchesSearch =
    item.description.toLowerCase().includes(text) ||
    item.category.toLowerCase().includes(text) ||
    item.type.toLowerCase().includes(text);

  const matchesCategory =
    filterCategory === "All" ||
    item.category === filterCategory;

  return matchesSearch && matchesCategory;
});
filteredTransactions.sort((a, b) => {
  switch (sortBy) {
    case "latest":
      return b.id - a.id;

    case "oldest":
      return a.id - b.id;

    case "highest":
      return b.amount - a.amount;

    case "lowest":
      return a.amount - b.amount;

    default:
      return 0;
  }
});

  return (
    <div
  className={
    darkMode
      ? "container dark"
      : "container"
  }
>
      <Header />
      <div className="theme-toggle">
  <button
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
  </button>
</div>

<Statistics
  balance={balance}
  income={income}
  expense={expense}
  transactions={transactions}
/>

<div className="charts-container">
  <div className="chart-card">
    <ExpensePieChart transactions={transactions} />
  </div>

  <div className="chart-card">
    <MonthlyBarChart
      income={income}
      expense={expense}
    />
  </div>
</div>
<BudgetCard expense={expense} />
<CategorySummary transactions={transactions} />
<TransactionSummary
  transactions={transactions}
/>
<DashboardCard
  transactions={transactions}
/>
<RecentTransactions
  transactions={transactions}
/>
<TransactionCount
  transactions={transactions}
/>

<TransactionForm
  amount={amount}
  setAmount={setAmount}
  description={description}
  setDescription={setDescription}
  category={category}
  setCategory={setCategory}
  type={type}
  setType={setType}
  handleTransaction={handleTransaction}
  editId={editId}
/>

<SearchBar
  search={search}
  setSearch={setSearch}
/>
<CategoryFilter
  filterCategory={filterCategory}
  setFilterCategory={setFilterCategory}
/>
<div className="sort-container">
  <label>Sort By: </label>

  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
  >
    <option value="latest">Latest</option>
    <option value="oldest">Oldest</option>
    <option value="highest">Highest Amount</option>
    <option value="lowest">Lowest Amount</option>
  </select>
</div>
<button
  onClick={exportCSV}
  className="export-btn"
>
  📥 Export Transactions
</button>
<button
  onClick={clearTransactions}
  className="clear-btn"
>
  🗑 Clear All Transactions
</button>
<ExportPDF
  transactions={transactions}
/>

<TransactionList
  transactions={filteredTransactions}
  deleteTransaction={deleteTransaction}
  editTransaction={editTransaction}
/>
<ToastContainer
  position="top-right"
  autoClose={2000}
  theme="colored"
/>
<Footer />
</div>
  );
}

export default App;