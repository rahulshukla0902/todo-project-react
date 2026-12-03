function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <div className="group flex items-center px-4 py-4 border-b border-[#ededed] bg-white min-h-[60px]">
      <button
        onClick={() => onToggleTodo(todo.id)}
        className={`w-10 h-10 rounded-full border shrink-0 mr-4 flex items-center justify-center text-2xl ${
          todo.completed
            ? "border-[#5dc2af] text-[#5dc2af]"
            : "border-[#d9d9d9]"
        }`}
      >
        {todo.completed ? "✓" : ""}
      </button>

      <p
        className={`text-2xl font-light w-full break-words ${
          todo.completed ? "text-[#d9d9d9] line-through" : "text-[#4d4d4d]"
        }`}
      >
        {todo.text}
      </p>

      <button
        onClick={() => onDeleteTodo(todo.id)}
        className="text-[#949494] text-3xl px-2 cursor-pointer hidden group-hover:block"
      >
        ×
      </button>
    </div>
  );
}

export default TodoItem;
