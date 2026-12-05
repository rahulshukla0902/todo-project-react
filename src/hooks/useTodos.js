import { useEffect, useState } from "react";

const useTodos = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, priority) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
      priority: priority,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  const editTodo = (id, newText) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo,
      ),
    );
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  function toggleAll() {
    const allCompleted = todos.every((todo) => todo.completed);

    setTodos((prevTodos) =>
      prevTodos.map((todo) => ({
        ...todo,
        completed: !allCompleted,
      })),
    );
  }

  function clearCompleted() {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  }

  return {
    todos,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    toggleAll,
    clearCompleted,
  };
};

export default useTodos;
