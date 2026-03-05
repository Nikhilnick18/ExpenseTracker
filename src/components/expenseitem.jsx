

function ExpenseItem({ expense, onDelete, onEdit }) {
  return (
    <li className="flex justify-between items-center 
      bg-gray-100 dark:bg-gray-700 
      text-black dark:text-white 
      p-3 rounded shadow">

      <div>
        <h3 className="font-semibold">
          {expense.title}
        </h3>

        <p className="text-sm opacity-70">
          {expense.category}
        </p>

        <p className="text-xs opacity-60">
          {expense.date}
        </p>
      </div>

      <div className="flex gap-3 items-center">
        <span className="font-bold text-green-600">
          ₹{expense.amount}
        </span>

        <button
          onClick={() => onEdit(expense)}
          className="text-blue-500 hover:underline"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(expense.id)}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ExpenseItem;