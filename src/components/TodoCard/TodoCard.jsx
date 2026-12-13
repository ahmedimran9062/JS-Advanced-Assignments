import "./TodoCard.css";

function TodoCard(props) {
  return (
    <li
      className="todoCard"
      data-priority={props.todoItem.priority}
      data-complete={props.todoItem.done}
    >
      <span className="todoLabel">
        {props.todoItem.done
          ? "Completed"
          : `${props.todoItem.priority} priority`}
      </span>
      <h3>{props.todoItem.title}</h3>
      <p>{props.todoItem.description}</p>
      <div className="actionBtnsContainer">
        <button
          className={props.todoItem.done ? "undoBtn" : "completeBtn"}
          onClick={() => props.todoAction("complete", props.todoItem)}
        >
          {props.todoItem.done ? "Undo" : "Complete"}
        </button>
        {!props.todoItem.done && (
          <button onClick={() => props.todoAction("edit", props.todoItem)}>
            Edit
          </button>
        )}
        <button onClick={() => props.todoAction("delete", props.todoItem)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoCard;
