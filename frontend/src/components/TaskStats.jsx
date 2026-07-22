import React from "react";
import { useTaskContext } from "../context/TaskContext.jsx";

const TaskStats = () => {
  const { counts } = useTaskContext();

  return (
    <div className="stats-row">
      <div className="stat-block">
        <span className="stat-number">{counts.total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-block">
        <span className="stat-number stat-pending">{counts.pending}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-block">
        <span className="stat-number stat-completed">{counts.completed}</span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
};

export default TaskStats;