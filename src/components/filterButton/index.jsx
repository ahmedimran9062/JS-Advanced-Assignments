import styles from "./FilterButton.module.css";
function FilterButton(props) {
  return (
    <button
      type="button"
      className={props.isActive ? `${styles.chip} ${styles.on}` : styles.chip}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
export default FilterButton;
