import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function ExpenseChart({ transactions }) {
  const categories = {};

  transactions.forEach((item) => {
    if (item.type === "expense") {
      categories[item.category] =
        (categories[item.category] || 0) + Number(item.amount);
    }
  });

  const data = Object.keys(categories).map((key) => ({
    name: key,
    value: categories[key],
  }));

  const COLORS = [
    "#2563eb",
    "#22c55e",
    "#ef4444",
    "#f59e0b",
    "#8b5cf6",
    "#06b6d4",
  ];

  if (data.length === 0) {
    return (
      <div className="chart-card">
        <h2>Expense by Category</h2>
        <p>No expense data available.</p>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h2>Expense by Category</h2>

      <PieChart width={450} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default ExpenseChart;