import styles from "./ExpenseForm.module.css";
import { useState, useEffect } from "react";
const today = new Date().toLocaleDateString("en-CA");
function ExpenseForm(props) {
  const [errors, setErrors] = useState({});

  const editingExpense = props.editingExpense;

  const [expenseItem, updateExpenseItem] = useState({
    title: "",
    amount: "",
    category: "",
    date: today,
    description: "",
  });
  useEffect(() => {
    if (editingExpense) {
      updateExpenseItem({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date,
        description: editingExpense.description,
      });
    }
  }, [editingExpense]);
  const changeHandler = (e) => {
    const { name, value } = e.target;
    updateExpenseItem((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };
  function cancelHandler() {
    updateExpenseItem({
      title: "",
      amount: "",
      category: "",
      date: today,
      description: "",
    });
    props.cancelEdit();
  }
  function submitHandler(e) {
    e.preventDefault();
    const newErrors = {};
    if (!expenseItem.title.trim()) newErrors.title = "Title is required";
    if (!expenseItem.amount || Number(expenseItem.amount) <= 0)
      newErrors.amount = "Enter an amount above 0";
    if (!expenseItem.category) newErrors.category = "Select a category";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    if (editingExpense) {
      props.updateExpense({
        ...expenseItem,
        id: editingExpense.id,
        amount: Number(expenseItem.amount),
      });
    } else {
      props.addExpense({
        ...expenseItem,
        id: Date.now(),
        amount: Number(expenseItem.amount),
      });
    }
    updateExpenseItem({
      title: "",
      amount: "",
      category: "",
      date: today,
      description: "",
    });
  }

  return (
    <section className={styles.card}>
      <div className={styles.cardTop}>
        <h2>{editingExpense ? "Edit" : "Add"} an expense</h2>
        {editingExpense && (
          <button onClick={() => cancelHandler()}>
            {" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-pencil-off preview-icon"
            >
              <path d="m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" />
              <path d="m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
              <path d="m15 5 4 4" />
              <path d="m2 2 20 20" />
            </svg>
            Cancel
          </button>
        )}
      </div>
      <form className={styles.expenseForm} action="" onSubmit={submitHandler}>
        <div>
          <div className={styles.labelRow}>
            <label htmlFor="title">What was it for?</label>
            {errors.title && <span>{errors.title}</span>}
          </div>

          <input
            type="text"
            placeholder="e.g. Lunch"
            id="title"
            name="title"
            value={expenseItem.title}
            onChange={changeHandler}
          />
        </div>
        <div>
          <div className={styles.labelRow}>
            <label htmlFor="amount">Amount (Rs)</label>
            {errors.amount && <span>{errors.amount}</span>}
          </div>
          <input
            type="number"
            onChange={changeHandler}
            placeholder="e.g. 850"
            id="amount"
            name="amount"
            value={expenseItem.amount}
          />
        </div>
        <div>
          <div className={styles.labelRow}>
            <label htmlFor="category">Category</label>
            {errors.category && <span>{errors.category}</span>}
          </div>
          <select
            name="category"
            id="category"
            onChange={changeHandler}
            value={expenseItem.category}
            className={expenseItem.category === "" ? styles.placeholder : ""}
          >
            <option value="">e.g. Bills</option>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
            <option value="Transport">Transport</option>
            <option value="Study">Study</option>
            <option value="Fun">Fun</option>
          </select>
        </div>

        <div>
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={expenseItem.date}
            onChange={changeHandler}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            id="description"
            value={expenseItem.description}
            onChange={changeHandler}
          ></textarea>
        </div>
        <button>{editingExpense ? "Edit" : "Add"} expense</button>
      </form>
    </section>
  );
}
export default ExpenseForm;
