import { useState } from "react";

function TodoInput({ onAddTodo, onToggleAll, allCompleted }) {
  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    if (e.key === "Enter") {
      const trimmedVal = inputValue.trim();

      if (!trimmedVal) {
        return;
      }

      onAddTodo(trimmedVal, priority);
      setInputValue("");
      setPriority("medium");
    }
  };

  return (
    <div className="flex items-center border-b border-[#e6e6e6]">
      <button
        onClick={onToggleAll}
        className={`w-15 shrink-0 text-[30px] cursor-pointer ${
          allCompleted ? "text-[#54e678]" : "text-gray-600"
        }`}
      >
        ✓
      </button>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleSubmit}
        placeholder="What needs to be done?"
        className="min-w-0 flex-1 py-4 pr-4 text-2xl font-light placeholder:text-[#999] outline-none border-none bg-white"
      />

      {/* Priority Selector */}
      <div className="shrink-0 mr-4">
        <div className="flex items-center gap-2 rounded-lg border border-[#e5e5e5] bg-white px-3 py-2 hover:border-[#bdbdbd] transition-colors">
          {/* Priority Flag */}
          <span
            className={`text-sm ${
              priority === "critical"
                ? "text-red-700"
                : priority === "high"
                  ? "text-orange-500"
                  : priority === "medium"
                    ? "text-blue-700"
                    : "text-green-700"
            }`}
          >
            ⚑
          </span>

          {/* Dropdown */}
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-[85px] appearance-none bg-transparent text-sm font-medium text-[#555] outline-none cursor-pointer"
          >
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium" selected>
              Medium
            </option>
            <option value="low">Low</option>
          </select>

          {/* Chevron */}
          <span className="text-[#888] text-xs pointer-events-none">▼</span>
        </div>
      </div>
    </div>
  );
}

export default TodoInput;
