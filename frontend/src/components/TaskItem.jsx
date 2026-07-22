import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext.jsx";
import ConfirmModal from "./ConfirmModal.jsx";

const priorityClass = {
  Low: "tag-low",
  Medium: "tag-medium",
  High: "tag-high",
};

const formatDate = (isoString) => {
  const d = new Date(isoString);
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const TaskItem = ({ task }) => {
  const { editTask, toggleStatus, removeTask } = useTaskContext();
  const [isEditing, setIsEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);
  const [titleError, setTitleError] = useState("");

  const isCompleted = task.status === "Completed";

  const startEdit = () => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setTitleError("");
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setTitleError("");
  };

  const saveEdit = async () => {
    if (!title.trim()) {
      setTitleError("Title cannot be empty.");
      return;
    }
    const result = await editTask(task._id, { title, description, priority });
    if (result.ok) {
      setIsEditing(false);
    }
  };

  return (
    <li className={`task-row ${isCompleted ? "task-row-completed" : ""}`}>
      

      {isEditing ? (
        <div className="task-edit-form">
          <div className="entry-row">
            <input
              type="text"
              className={`entry-title-input ${titleError ? "input-error" : ""}`}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) setTitleError("");
              }}
              aria-label="Edit task title"
            />
            <select
              className="entry-priority-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              aria-label="Edit priority"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          {titleError && <p className="field-error">{titleError}</p>}
          <textarea
            className="entry-description-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            aria-label="Edit task description"
          />
          <div className="entry-footer">
            <button className="btn btn-ghost" onClick={cancelEdit} type="button">
              Cancel
            </button>
            <button className="btn btn-primary" onClick={saveEdit} type="button">
              Save changes
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-main">
            <label className="task-checkbox">
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => toggleStatus(task._id)}
                aria-label={`Mark "${task.title}" as ${isCompleted ? "pending" : "completed"}`}
              />
              <span className="checkbox-mark" />
            </label>

            <div className="task-body">
              <div className="task-heading-row">
                <h3 className={`task-title ${isCompleted ? "task-title-done" : ""}`}>
                  {task.title}
                </h3>
                <span className={`tag ${priorityClass[task.priority] || "tag-medium"}`}>
                  {task.priority}
                </span>
                {isCompleted && <span className="stamp">Done</span>}
              </div>
              {task.description && <p className="task-description">{task.description}</p>}
              <div className="task-meta">
                <span className="task-date">Created {formatDate(task.createdDate)}</span>
                <span className={`status-pill ${isCompleted ? "status-completed" : "status-pending"}`}>
                  {task.status}
                </span>
              </div>
            </div>
          </div>

          <div className="task-actions">
            <button className="icon-btn" onClick={startEdit} type="button" aria-label="Edit task">
              Edit
            </button>
            <button
              className="icon-btn icon-btn-danger"
              onClick={() => setConfirmOpen(true)}
              type="button"
              aria-label="Delete task"
            >
              Delete
            </button>
          </div>
        </>
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Delete this task?"
        message={`"${task.title}" will be removed for good. This can't be undone.`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          removeTask(task._id);
          setConfirmOpen(false);
        }}
      />
    </li>
  );
};

export default TaskItem;