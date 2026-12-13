import TodoCard from "../TodoCard/TodoCard";
import SearchBar from "../SearchBar/SearchBar";
import FilterButtons from "../FilterButtons/FilterButtons";
import "./TodoList.css";
import { useState } from "react";

function TodoList(props) {
  const [selectedFIlter, setSelectedFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const filteredTodoArr = props.todoArr.filter((todo) => {
    let filterResult = true;
    if (selectedFIlter === "Active") {
      filterResult = !todo.done;
    } else if (selectedFIlter === "Completed") {
      filterResult = todo.done;
    }
    const searchResult =
      todo.title.toLowerCase().includes(searchText.toLowerCase()) ||
      todo.description.toLowerCase().includes(searchText.toLowerCase());

    return filterResult && searchResult;
  });
  return props.todoArr.length === 0 ? (
    <p className="noResult">No task yet</p>
  ) : (
    <>
      <SearchBar setSearchText={setSearchText} />
      <FilterButtons
        selectedFIlter={selectedFIlter}
        setSelectedFilter={setSelectedFilter}
        todoStat={props.todoStat}
      />

      <ul className="todoList">
        {filteredTodoArr.map((todoItem) => (
          <TodoCard
            key={todoItem.id}
            todoItem={todoItem}
            todoAction={props.todoAction}
          />
        ))}
      </ul>
      {filteredTodoArr.length === 0 && (
        <p className="noResult">
          {searchText.trim() !== ""
            ? `No result matching ${searchText}`
            : `No ${selectedFIlter.toLowerCase()} todo found`}
        </p>
      )}
    </>
  );
}

export default TodoList;
