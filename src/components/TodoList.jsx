import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleTodo, onDeleteTodo, onEditTodo }) {
  return (
    <div>
      {todos?.map((todo) => (
        <TodoItem
          todo={todo}
          key={todo.id}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          onEditTodo={onEditTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
