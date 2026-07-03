import { FaWallet } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <FaWallet className="logo"/>

      <div>
        <h1>Student Expense Tracker</h1>
        <p>Track • Save • Grow</p>
      </div>
    </header>
  );
}

export default Header;