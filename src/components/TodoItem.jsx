import { useState, useEffect, useRef } from "react";

function TodoItem({ todo, onToggleTodo, onDeleteTodo, onEditTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const editInputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  function handleSave() {
    const trimmedValue = editValue.trim();

    if (!trimmedValue) {
      onDeleteTodo(todo.id);
      return;
    }

    onEditTodo(todo.id, trimmedValue);
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSave();
    }

    if (e.key === "Escape") {
      setEditValue(todo.text);
      setIsEditing(false);
    }
  }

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

      {isEditing ? (
        <input
          ref={editInputRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className="w-full text-2xl font-light outline-none border border-gray-300 px-2 py-1"
        />
      ) : (
        <p
          onDoubleClick={() => {
            setEditValue(todo.text);
            setIsEditing(true);
          }}
          className={`text-2xl font-light w-full break-words cursor-default ${
            todo.completed ? "text-[#d9d9d9] line-through" : "text-[#4d4d4d]"
          }`}
        >
          {todo.text}
        </p>
      )}

      {/* Priority Badge */}
      <span
        className={`shrink-0 ml-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide ${
          todo.priority === "critical"
            ? "bg-red-100 text-red-700"
            : todo.priority === "high"
              ? "bg-orange-100 text-orange-700"
              : todo.priority === "medium"
                ? "bg-blue-100 text-blue-700"
                : "bg-green-100 text-green-700"
        }`}
      >
        {todo.priority || "medium"}
      </span>

      {!isEditing && (
        <button
          onClick={() => onDeleteTodo(todo.id)}
          className="text-[#949494] text-3xl px-2 cursor-pointer invisible group-hover:block group-hover:visible"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default TodoItem;
