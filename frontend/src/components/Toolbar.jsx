import React from "react";
import { useTaskContext } from "../context/TaskContext.jsx";

const Toolbar = () => {
  const { search, setSearch, statusFilter, setStatusFilter, sortOrder, setSortOrder } =
    useTaskContext();

  return (
    <div className="toolbar">
      <input
        type="text"
        className="search-input"
        placeholder="Search tasks by title…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search tasks"
      />

      <div className="toolbar-controls">
        <div className="segmented" role="tablist" aria-label="Filter by status">
          {["All", "Pending", "Completed"].map((option) => (
            <button
              key={option}
              type="button"
              className={`segmented-btn ${statusFilter === option ? "segmented-btn-active" : ""}`}
              onClick={() => setStatusFilter(option)}
              role="tab"
              aria-selected={statusFilter === option}
            >
              {option}
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort tasks"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
    </div>
  );
};

export default Toolbar;