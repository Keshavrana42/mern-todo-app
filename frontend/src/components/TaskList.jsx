import React from "react";
import { useTaskContext } from "../context/TaskContext.jsx";
import TaskItem from "./TaskItem.jsx";

const TaskList = () => {
  const { tasks, loading, error, search, statusFilter } = useTaskContext();

  if (loading) {
    return <p className="state-message">Reading the ledger…</p>;
  }

  if (error) {
    return <p className="state-message state-error">{error}</p>;
  }

  if (tasks.length === 0) {
    const isFiltered = search || statusFilter !== "All";
    return (
      <div className="empty-state">
        <p className="empty-title">
          {isFiltered ? "No tasks match this view" : "Nothing on the ledger yet"}
        </p>
        <p className="empty-sub">
          {isFiltered
            ? "Try clearing the search or switching filters."
            : "Add your first task above to get started."}
        </p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;