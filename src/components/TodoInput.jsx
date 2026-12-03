import { useState } from "react";

function TodoInput({ onAddTodo, onToggleAll, allCompleted }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    if (e.key === "Enter") {
      const trimmedVal = inputValue.trim();

      if (!trimmedVal) {
        return;
      }

      onAddTodo(trimmedVal);
      setInputValue("");
    }
  };

  return (
    <div className="flex items-center border-b border-[#e6e6e6]">
      <button
        onClick={onToggleAll}
        className={`w-15 shrink-0 text-[22px] rotate-90 cursor-pointer ${
          allCompleted ? "text-[#484848]" : "text-[#d9d9d9]"
        }`}
      >
        ❯
      </button>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleSubmit}
        placeholder="What needs to be done?"
        className="w-full py-4 pr-4 text-2xl font-light italic placeholder:text-[#999] outline-none border-none bg-white"
      />
    </div>
  );
}

export default TodoInput;
