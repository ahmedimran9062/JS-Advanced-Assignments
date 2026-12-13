import Header from "../../components/Header/Header";
import Stats from "../../components/Stats/Stats";
import TodoForm from "../../components/TodoForm/TodoForm";
import TodoList from "../../components/TodoList/TodoList";
import { useState } from "react";
import "./Home.css";

function Home() {
  const [todoArr, setTodoArr] = useState([
    {
      id: 1,
      title: "Buy groceries for the week",
      description: "Pick up milk, eggs, bread, chicken, and fresh veggies.",
      priority: "high",
      done: false,
    },
    {
      id: 2,
      title: "Pay electricity bill",
      description:
        "Settle the monthly bill before the due date to avoid late fees.",
      priority: "high",
      done: true,
    },
    {
      id: 3,
      title: "Refill prescription medication",
      description:
        "Drop off the refill request at the pharmacy before evening.",
      priority: "high",
      done: true,
    },
    {
      id: 4,
      title: "Submit rent transfer",
      description:
        "Send this month's rent payment and save the transfer receipt.",
      priority: "high",
      done: false,
    },
    {
      id: 5,
      title: "Call dentist to book a checkup",
      description:
        "Ask for an afternoon slot next week for a routine cleaning.",
      priority: "medium",
      done: false,
    },
    {
      id: 6,
      title: "Take out the trash",
      description:
        "Bag up kitchen and recycling bins and put them out tonight.",
      priority: "medium",
      done: true,
    },
    {
      id: 7,
      title: "Do a load of laundry",
      description: "Wash darks on cold, hang shirts to dry, and fold towels.",
      priority: "medium",
      done: true,
    },
    {
      id: 8,
      title: "Meal prep lunches for work",
      description:
        "Cook rice, roast vegetables, and pack containers for three days.",
      priority: "medium",
      done: false,
    },
    {
      id: 9,
      title: "Vacuum the living room rug",
      description: "Run the vacuum over the main floor and under the sofa.",
      priority: "medium",
      done: false,
    },
    {
      id: 10,
      title: "Water indoor plants",
      description: "Check soil moisture on the ferns and desk succulents.",
      priority: "low",
      done: false,
    },
    {
      id: 11,
      title: "Clean out the fridge",
      description: "Toss expired leftovers and wipe down the shelves.",
      priority: "low",
      done: true,
    },
    {
      id: 12,
      title: "Organize desk cables and charger",
      description: "Coil loose cords and label the laptop and phone adapters.",
      priority: "low",
      done: true,
    },
    {
      id: 13,
      title: "Donate books no longer read",
      description: "Box up finished paperbacks for the local library drop-off.",
      priority: "low",
      done: false,
    },
    {
      id: 14,
      title: "Back up phone photos",
      description:
        "Sync recent camera roll pictures to cloud storage over Wi-Fi.",
      priority: "low",
      done: true,
    },
  ]);
  const [editingItem, setEditingItem] = useState(null);
  const total = todoArr.length;
  const active = todoArr.filter((todo) => !todo.done).length;
  const todoStat = {
    total: total,
    active: active,
    completed: total - active,
  };

  function todoAction(method, todoItem) {
    const id = todoItem.id;
    if (method === "add") {
      if (editingItem) {
        setTodoArr((prev) =>
          prev.map((todo) =>
            todo.id === editingItem.id
              ? { ...todoItem, id: editingItem.id }
              : todo,
          ),
        );
        setEditingItem(null);
      } else {
        setTodoArr((prev) => [{ ...todoItem, id: Date.now() }, ...prev]);
      }
    }
    if (method === "delete") {
      setTodoArr((prev) => prev.filter((todo) => todo.id !== id));
    }
    if (method === "complete") {
      setTodoArr((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, done: !todo.done } : todo,
        ),
      );
    }
    if (method === "edit") {
      setEditingItem(todoItem);
    }
  }
  return (
    <>
      <Header />
      <main>
        {todoArr.length > 0 && <Stats todoStat={todoStat} />}
        <div className="layout">
          <TodoForm editingItem={editingItem} todoAction={todoAction} />
          <section className="listSection">
            <TodoList
              todoArr={todoArr}
              todoStat={todoStat}
              todoAction={todoAction}
            />
          </section>
        </div>
      </main>
    </>
  );
}

export default Home;
