import styles from "./home.module.css";
import Header from "../../components/header";
import SummaryCards from "../../components/summaryCards";
import ExpenseForm from "../../components/expenseForm";
import ExpenseList from "../../components/expenseList";
import { useState, useEffect } from "react";

function Home() {
  const [expenseArr, setExpenseArr] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenseArr));
  }, [expenseArr]);
  function addExpense(newExpense) {
    setExpenseArr((prevArr) => [newExpense, ...prevArr]);
  }
  function deleteExpense(id) {
    setExpenseArr((prev) => prev.filter((expense) => expense.id !== id));
  }
  const [editingExpense, setEditingExpense] = useState(null);
  function updateExpense(updated) {
    setExpenseArr((prev) =>
      prev.map((expense) => (expense.id === updated.id ? updated : expense)),
    );
    setEditingExpense(null);
  }
  console.log(editingExpense);
  return (
    <div className={styles.page}>
      <Header expenseArr={expenseArr} />
      <main>
        <SummaryCards expenseArr={expenseArr} />
        <ExpenseForm
          addExpense={addExpense}
          editingExpense={editingExpense}
          updateExpense={updateExpense}
          cancelEdit={() => setEditingExpense(null)}
        />
        <ExpenseList
          expenseArr={expenseArr}
          deleteExpense={deleteExpense}
          editExpense={setEditingExpense}
        />
      </main>
    </div>
  );
}
export default Home;
