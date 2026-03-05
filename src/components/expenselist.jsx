
import ExpenseItem from "./ExpenseItem";

function ExpenseList({ items, onDelete, onEdit }) {
  if (items.length === 0) {
    return <p className="text-center text-gray-500">No expenses found.</p>;
  }

  return (
    <ul className="space-y-3">
      {items.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default ExpenseList;