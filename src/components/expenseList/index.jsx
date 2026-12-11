import styles from "./ExpenseList.module.css";
import ExpenseFilters from "../expenseFilters";
import ExpenseCard from "../expenseCard";
import { useState } from "react";
function ExpenseList(props) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const filteredExpenses = props.expenseArr.filter((expense) => {
    const categoryResult =
      selectedCategory === "All" || expense.category === selectedCategory;
    const searchResult =
      expense.title.toLowerCase().includes(searchText.toLowerCase()) ||
      expense.description.toLowerCase().includes(searchText.toLowerCase());

    return categoryResult && searchResult;
  });
  return props.expenseArr.length === 0 ? (
    <p className={styles.noResult}>
      {" "}
      No expenses yet. Add your first one above.
    </p>
  ) : (
    <section>
      <div className={styles.listHead}>
        <h2>Recent expenses</h2>
        {filteredExpenses.length > 0 && (
          <span className={styles.listCount}>
            {filteredExpenses.length}{" "}
            {filteredExpenses.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </div>
      <ExpenseFilters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setSearchText={setSearchText}
      />
      <ul className={styles.expenseList}>
        {filteredExpenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            deleteExpense={props.deleteExpense}
            editExpense={props.editExpense}
          />
        ))}
      </ul>
      {filteredExpenses.length === 0 && (
        <p className={styles.noResult}>
          {searchText.trim() !== ""
            ? `No expense matching ${searchText}`
            : `  No ${selectedCategory.toLowerCase()} expense yet`}
        </p>
      )}
    </section>
  );
}
export default ExpenseList;
