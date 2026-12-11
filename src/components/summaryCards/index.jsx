import styles from "./SummaryCards.module.css";
function SummaryCards(props) {
  const count = props.expenseArr.length;
  if (count === 0) return null;

  const total = props.expenseArr.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );
  const formattedTotal =
    total > 10000000
      ? total.toLocaleString(undefined, {
          notation: "compact",
          maximumFractionDigits: 1,
        })
      : total.toLocaleString();
  const avereage = Number((total / count).toFixed());
  const formattedAvg = avereage.toLocaleString(undefined, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const latest = props.expenseArr[0];
  const date = new Date(latest.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  const categories = ["Food", "Bills", "Transport", "Study", "Fun"];
  const categoryTotal = categories.map((category) => {
    const amount = props.expenseArr
      .filter((expense) => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0);
    return { category: category, amount: amount };
  });
  categoryTotal.sort((a, b) => b.amount - a.amount);
  const biggest = categoryTotal[0];
  return (
    <section className={styles.summaryGrid}>
      <div
        className={
          count === 1
            ? `${styles.summaryCard} ${styles.wide}`
            : styles.summaryCard
        }
      >
        <p className={styles.summaryLabel}>Biggest category</p>
        <p className={styles.summaryValue}>{biggest.category}</p>
        <p className={styles.summarySub}>
          Rs {biggest.amount.toLocaleString()} of
          <span title={total.toLocaleString()} className={styles.total}>
            {" "}
            Rs {formattedTotal}
          </span>
        </p>
      </div>
      {count > 1 && (
        <div className={styles.summaryCard}>
          <p className={styles.summaryLabel}>Average expense</p>
          <p title={avereage.toLocaleString()} className={styles.summaryValue}>
            Rs {formattedAvg}
          </p>
          <p className={styles.summarySub}>across {count} entries</p>
        </div>
      )}

      <div className={styles.summaryCard}>
        <p className={styles.summaryLabel}>Latest expense</p>
        <p className={styles.summaryValue}>
          Rs {latest.amount.toLocaleString()}
        </p>
        <p className={styles.summarySub}>
          {latest.title}, {date}
        </p>
      </div>
    </section>
  );
}
export default SummaryCards;
