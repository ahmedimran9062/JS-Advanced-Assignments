import styles from "./ExpenseCard.module.css";
function ExpenseCard(props) {
  const date = new Date(props.expense.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  return (
    <li className={styles.expenseCard}>
      <div className={styles.expenseTop}>
        <h3>{props.expense.title}</h3>
        <span>Rs {props.expense.amount.toLocaleString()}</span>
      </div>
      <p>{props.expense.description}</p>
      <div className={styles.expenseBottom}>
        <div className={styles.expenseInfo}>
          <span
            data-category={props.expense.category}
            className={styles.categoryDot}
          ></span>
          <span className={styles.categoryText}>{props.expense.category}</span>
          <time dateTime={props.expense.date} className={styles.expenseDate}>
            {date}
          </time>
        </div>
        <div className={styles.actionBtnsContainer}>
          <button onClick={() => props.editExpense(props.expense)}>Edit</button>
          <button onClick={() => props.deleteExpense(props.expense.id)}>
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
export default ExpenseCard;
