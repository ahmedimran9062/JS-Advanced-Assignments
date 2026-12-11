import styles from "./ExpenseFilters.module.css";
import FilterButton from "../filterButton";
function ExpenseFilters(props) {
  const categories = ["All", "Food", "Bills", "Transport", "Study", "Fun"];

  return (
    <div>
      <div className={styles.search}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <label htmlFor="search">
          <input
            type="search"
            id="search"
            placeholder="Search by title or description"
            onChange={(e) => props.setSearchText(e.target.value)}
          />
        </label>
      </div>

      <div className={styles.filters} role="group">
        {categories.map((category) => (
          <FilterButton
            key={category}
            label={category}
            isActive={category === props.selectedCategory}
            onClick={() => props.setSelectedCategory(category)}
          />
        ))}
      </div>
    </div>
  );
}
export default ExpenseFilters;
