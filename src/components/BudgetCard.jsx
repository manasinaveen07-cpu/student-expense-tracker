import { useState, useEffect } from "react";

function BudgetCard({ expense }) {
  const [budget, setBudget] = useState(() => {
    return Number(localStorage.getItem("budget")) || 30000;
  });

  const [inputBudget, setInputBudget] = useState(budget);

  useEffect(() => {
    localStorage.setItem("budget", budget);
  }, [budget]);

  const remaining = budget - expense;

  const percentage =
    budget > 0 ? Math.min((expense / budget) * 100, 100) : 0;

  const saveBudget = () => {
    if (inputBudget <= 0) return;

    setBudget(Number(inputBudget));
  };

  return (
    <div className="budget-card">
      <h2>💰 Monthly Budget</h2>

      <div className="budget-input">
        <input
          type="number"
          value={inputBudget}
          onChange={(e) => setInputBudget(e.target.value)}
          placeholder="Enter Budget"
        />

        <button onClick={saveBudget}>
          Save Budget
        </button>
      </div>

      <h3>₹{budget}</h3>

      <div className="progress">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
          }}
        ></div>
      </div>

      <p>
        <strong>Spent:</strong> ₹{expense}
      </p>

      <p>
        <strong>Remaining:</strong> ₹{remaining}
      </p>

      {expense > budget && (
        <p className="warning">
          ⚠ Budget Exceeded!
        </p>
      )}
    </div>
  );
}

export default BudgetCard;