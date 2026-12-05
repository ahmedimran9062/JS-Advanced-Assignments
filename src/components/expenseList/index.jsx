import "./ExpenseList.css";
function ExpenseList() {
  return (
    <section>
      <div className="listHead">
        <h2>Recent expenses</h2>
        <span className="listCount">5 entires</span>
      </div>
      <ul className="expenseList">
        <li className="expenseItem">
          <p className="expenseTitle">Biryani with friends</p>
          <span className="expenseAmount">Rs 1,200</span>
          <time className="expenseDate"> 12 July</time>
        </li>
        <li className="expenseItem">
          <p className="expenseTitle">Bus card top-up</p>
          <span className="expenseAmount">Rs 800</span>
          <time className="expenseDate"> 14 Aug</time>
        </li>
        <li className="expenseItem">
          <p className="expenseTitle">Internet bill</p>
          <span className="expenseAmount">Rs 3,000</span>
          <time className="expenseDate"> 01 Sep</time>
        </li>
        <li className="expenseItem">
          <p className="expenseTitle">Notebooks and pens</p>
          <span className="expenseAmount">Rs 650</span>
          <time className="expenseDate">29 Oct</time>
        </li>
        <li className="expenseItem">
          <p className="expenseTitle">Car refuel</p>
          <span className="expenseAmount">Rs 65,500</span>
          <time className="expenseDate">01 Dec</time>
        </li>
      </ul>
    </section>
  );
}
export default ExpenseList;
