import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext.jsx";

const TaskForm = () => {
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const titleError = touched && !title.trim() ? "Give the task a title before adding it." : "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);

    if (!title.trim()) return;

    setSubmitting(true);
    const result = await addTask({ title, description, priority });
    setSubmitting(false);

    if (result.ok) {
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setTouched(false);
    }
  };

  return (
    <form className="entry-card" onSubmit={handleSubmit} noValidate>
      <p className="entry-eyebrow">New entry</p>
      <div className="entry-row">
        <input
          type="text"
          className={`entry-title-input ${titleError ? "input-error" : ""}`}
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-label="Task title"
        />
        <select
          className="entry-priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Priority"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {titleError && <p className="field-error">{titleError}</p>}

      <textarea
        className="entry-description-input"
        placeholder="Add a detail or two (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
        aria-label="Task description"
      />

      <div className="entry-footer">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Adding…" : "Add task"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;