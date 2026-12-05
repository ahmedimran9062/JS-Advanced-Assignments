import Header from "./components/header";
import ExpenseForm from "./components/expenseForm";
import ExpenseList from "./components/expenseList";

function App() {
  return (
    <>
      <Header></Header>
      <main>
        <ExpenseForm />
        <ExpenseList />
      </main>
    </>
  );
}

export default App;
