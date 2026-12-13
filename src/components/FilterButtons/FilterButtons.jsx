import "./FilterButtons.css";

function FilterButtons(props) {
  const stat = props.todoStat;

  return (
    stat.total > 0 && (
      <div className="filterContainer">
        <button
          className={
            props.selectedFIlter === "All" ? `filterBtns active` : "filterBtns"
          }
          onClick={() => props.setSelectedFilter("All")}
        >
          All <span>({stat.total})</span>
        </button>
        <button
          className={
            props.selectedFIlter === "Active"
              ? `filterBtns active`
              : "filterBtns"
          }
          onClick={() => props.setSelectedFilter("Active")}
        >
          Active <span>({stat.active})</span>
        </button>
        <button
          className={
            props.selectedFIlter === "Completed"
              ? `filterBtns active`
              : "filterBtns"
          }
          onClick={() => props.setSelectedFilter("Completed")}
        >
          Completed <span>({stat.completed})</span>
        </button>
      </div>
    )
  );
}

export default FilterButtons;
