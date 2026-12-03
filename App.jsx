import TodoHeader from "./components/TodoHeader";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFooter from "./components/TodoFooter";
import TodoInfo from "./components/TodoInfo";
import useTodos from "./hooks/useTodos";
import { useState } from "react";

function App() {
  const {
    todos,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    toggleAll,
    clearCompleted,
  } = useTodos();
  const [currentFilter, setCurrentFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "active") {
      return !todo.completed;
    }

    if (currentFilter === "completed") {
      return todo.completed;
    }

    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="w-full max-w-[550px] mx-auto mt-24 max-sm:mt-12 px-2">
      <TodoHeader />

      <div className="relative">
        {/* Paper layers */}
        <div className="absolute left-[4px] right-[4px] bottom-[-4px] h-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.15)]"></div>

        <div className="absolute left-[8px] right-[8px] bottom-[-8px] h-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)]"></div>

        {/* Main todo box */}
        <div className="relative bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2),0_25px_50px_rgba(0,0,0,0.1)]">
          <TodoInput
            onAddTodo={addTodo}
            onToggleAll={toggleAll}
            allCompleted={
              todos.length > 0 && todos.every((todo) => todo.completed)
            }
          />

          <TodoList
            todos={filteredTodos}
            onEditTodo={editTodo}
            onToggleTodo={toggleTodo}
            onDeleteTodo={deleteTodo}
          />

          <TodoFooter
            activeCount={activeCount}
            currentFilter={currentFilter}
            onFilterChange={setCurrentFilter}
            onClearCompleted={clearCompleted}
            hasCompleted={todos.some((todo) => todo.completed === true)}
          />
        </div>
      </div>

      <TodoInfo />
    </div>
  );
}

export default App;
