

import { useState, useEffect } from "react";

function ExpenseForm({ onAdd, onUpdate, editingExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
    }
  }, [editingExpense]);

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !amount || !date) return;

    const expenseData = {
      id: editingExpense ? editingExpense.id : Date.now(),
      title,
      amount: Number(amount),
      category,
      date,
    };

    editingExpense
      ? onUpdate(expenseData)
      : onAdd(expenseData);

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
  };

  return (
    <form onSubmit={submitHandler} className="space-y-3">
      <input
        type="text"
        placeholder="Title"
        className="w-full border p-2 rounded text-black"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        className="w-full border p-2 rounded text-black"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="date"
        className="w-full border p-2 rounded text-black"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        className="w-full border p-2 rounded text-black"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Misc">Misc</option>
      </select>

      <button className="w-full bg-blue-500 text-white p-2 rounded">
        {editingExpense ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
}

export default ExpenseForm;