import styles from "./Header.module.css";
import logo from "../../assets/kharcha-logo.svg";
function Header(props) {
  const total = props.expenseArr.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );
  return (
    <header className={styles.header}>
      <a href="index.html">
        <img
          src={logo}
          alt="Kharcha"
          className={total > 0 ? styles.logo : styles.logoBig}
        />
      </a>
      {total > 0 && (
        <>
          <p className={styles.totalExpense}>Rs. {total.toLocaleString()}</p>
          <p className={styles.totalLabel}>spent so far</p>
        </>
      )}
    </header>
  );
}
export default Header;
