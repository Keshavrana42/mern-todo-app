import React from "react";
import { ToastContainer } from "react-toastify";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskStats from "./components/TaskStats.jsx";
import Toolbar from "./components/Toolbar.jsx";

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Daily Ledger</p>
        <h1 className="page-title">To-Do List</h1>
        <p className="page-sub">Keep a running account of what's done and what's owed.</p>
      </header>

      <main className="page-main">
        <TaskStats />
        <TaskForm />
        <Toolbar />
        <TaskList />
      </main>

      <footer className="page-footer">
        <span>Entries are saved straight to the ledger — no draft is ever lost.</span>
      </footer>

      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar
        newestOnTop
        theme="light"
      />
    </div>
  );
}

export default App;