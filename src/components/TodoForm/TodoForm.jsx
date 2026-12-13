import "./TodoForm.css";
import { useState, useEffect } from "react";

function TodoForm(props) {
  const [todoItem, setTodoItem] = useState({
    title: "",
    description: "",
    priority: "",
  });
  const editingItem = props.editingItem;
  useEffect(() => {
    if (editingItem) {
      setTodoItem({
        title: editingItem.title,
        description: editingItem.description,
        priority: editingItem.priority,
      });
    }
  }, [editingItem]);
  function changeHandler(e) {
    const { name, value } = e.target;
    setTodoItem((prevData) => ({ ...prevData, [name]: value }));
  }
  function submitHandler(e) {
    e.preventDefault();
    props.todoAction("add", todoItem);
    setTodoItem({
      title: "",
      description: "",
      priority: "",
    });
  }
  return (
    <section className="formCard">
      <h2>{!editingItem ? "Add" : "Edit"} a todo</h2>
      <form className="todoForm" onSubmit={submitHandler}>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          placeholder="What needs doing?"
          name="title"
          id="title"
          value={todoItem.title}
          onChange={changeHandler}
        />

        <label htmlFor="description">Description</label>
        <textarea
          name="description"
          id="description"
          placeholder="Add the details"
          value={todoItem.description}
          onChange={changeHandler}
        ></textarea>

        <label htmlFor="priority">Priority</label>
        <select
          name="priority"
          id="priority"
          required
          value={todoItem.priority}
          onChange={changeHandler}
        >
          <option value="" hidden>
            How important is it?
          </option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button className="todoFormBtn">
          {!editingItem ? "Add" : "Update"} todo
        </button>
      </form>
    </section>
  );
}

export default TodoForm;
