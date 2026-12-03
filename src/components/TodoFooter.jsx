function TodoFooter({
  onClearCompleted,
  hasCompleted,
  activeCount,
  currentFilter,
  onFilterChange,
}) {
  const filters = ["all", "active", "completed"];

  return (
    <div className="flex items-center justify-between flex-wrap gap-3 px-4 py-3 text-sm text-[#777] relative">
      <span>
        {activeCount} {activeCount === 1 ? "item" : "items"} left!
      </span>

      <div className="flex gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`px-2 py-1 rounded border ${
              currentFilter === filter
                ? "border-[#ce464d]"
                : "border-transparent"
            }`}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className="cursor-pointer hover:underline"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}

export default TodoFooter;
