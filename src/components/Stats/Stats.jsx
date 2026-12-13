import "./Stats.css";

function Stats(props) {
  const stat = props.todoStat;
  return (
    <div className="todoStats">
      <div className="statTotal">
        <span>Total</span>
        <span className="statCount">{stat.total}</span>
      </div>
      <div className="statActive">
        <span>Active</span>
        <span className="statCount">{stat.active}</span>
      </div>
      {stat.completed > 0 && (
        <div className="statCompleted">
          <span>Completed</span>
          <span className="statCount">{stat.completed}</span>
        </div>
      )}
    </div>
  );
}

export default Stats;
