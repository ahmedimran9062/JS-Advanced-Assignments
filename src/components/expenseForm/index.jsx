import "./ExpenseForm.css";
function ExpenseForm() {
  return (
    <section className="card">
      <h2>Add an expense</h2>
      <form className="expenseForm" action="">
        <div>
          <label htmlFor="title">What was it for</label>
          <input type="text" placeholder="e.g. Lunch" id="title" name="title" />
        </div>
        <div>
          <label htmlFor="amount">Amount (Rs)</label>
          <input
            type="number"
            placeholder="e.g. 850"
            id="amount"
            name="amount"
          />
        </div>
        <div>
          <label htmlFor="date">Date</label>
          <input type="date" id="date" name="date" />
        </div>
        <button>Add expense</button>
      </form>
    </section>
  );
}
export default ExpenseForm;
