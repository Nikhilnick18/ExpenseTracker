

import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("newest");
  const [editingExpense, setEditingExpense] = useState(null);
  const [darkMode, setDarkMode] = useState(false);


  // save expenses
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);


  // dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);


  const addExpense = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };


  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };


  const updateExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === updatedExpense.id ? updatedExpense : item
      )
    );
    setEditingExpense(null);
  };


  // filtering + search + sorting
  const filteredExpenses = expenses
    .filter((item) =>
      filter === "All" ? true : item.category === filter
    )
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {

      if (sortType === "newest")
        return new Date(b.date) - new Date(a.date);

      if (sortType === "oldest")
        return new Date(a.date) - new Date(b.date);

      if (sortType === "amountHigh")
        return b.amount - a.amount;

      if (sortType === "amountLow")
        return a.amount - b.amount;

      return 0;
    });


  // total calculation FIX
  const total = filteredExpenses.reduce(
    (acc, curr) => acc + Number(curr.amount),
    0
  );


  return (
    <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900 transition">

      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 dark:text-white shadow-xl rounded-2xl p-6">

        <h1 className="text-2xl font-bold text-center mb-4">
          Expense Tracker
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mb-4 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
        >
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>


        <ExpenseForm
          onAdd={addExpense}
          onUpdate={updateExpense}
          editingExpense={editingExpense}
        />


        <input
          type="text"
          placeholder="Search expense..."
          className="w-full border p-2 rounded mt-4 mb-3 text-black"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <div className="flex flex-wrap gap-3 justify-between items-center mb-4">

          <select
            className="border p-2 rounded text-black"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Misc">Misc</option>
          </select>


          <select
            className="border p-2 rounded text-black"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="amountHigh">Amount High → Low</option>
            <option value="amountLow">Amount Low → High</option>
          </select>


          <h2 className="font-semibold">
            Total: ₹{total}
          </h2>

        </div>


        <ExpenseList
          items={filteredExpenses}
          onDelete={deleteExpense}
          onEdit={setEditingExpense}
        />

      </div>

    </div>
  );
}

export default App;