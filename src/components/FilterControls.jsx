import React from "react";

function FilterControls({ currentFilter, onSetFilter }) {
  return (
    <div className="filter-controls">
      <button
        onClick={() => onSetFilter("all")}
        className={`btn-filter ${currentFilter === "all" ? "active" : ""}`}
      >
        All
      </button>
      <button
        onClick={() => onSetFilter("pending")}
        className={`btn-filter ${currentFilter === "pending" ? "active" : ""}`}
      >
        Pending
      </button>
      <button
        onClick={() => onSetFilter("completed")}
        className={`btn-filter ${
          currentFilter === "completed" ? "active" : ""
        }`}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterControls;
