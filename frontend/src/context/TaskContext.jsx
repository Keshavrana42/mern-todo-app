import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TaskContext = createContext();

export const useTaskContext = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [counts, setCounts] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API_BASE}/tasks`, {
        params: {
          search: search || undefined,
          status: statusFilter !== "All" ? statusFilter : undefined,
          sort: sortOrder,
        },
      });
      setTasks(data.tasks);
      setCounts(data.counts);
      setError(null);
    } catch (err) {
      setError("Could not reach the server. Is the backend running?");
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, sortOrder]);

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, statusFilter, sortOrder]);

  const addTask = async (payload) => {
    try {
      await axios.post(`${API_BASE}/tasks`, payload);
      toast.success("Task added");
      fetchTasks();
      return { ok: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to add task";
      toast.error(msg);
      return { ok: false, message: msg };
    }
  };

  const editTask = async (id, payload) => {
    try {
      await axios.put(`${API_BASE}/tasks/${id}`, payload);
      toast.success("Task updated");
      fetchTasks();
      return { ok: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update task";
      toast.error(msg);
      return { ok: false, message: msg };
    }
  };

  const toggleStatus = async (id) => {
    try {
      await axios.patch(`${API_BASE}/tasks/${id}/status`);
      fetchTasks();
    } catch (err) {
      toast.error("Failed to change task status");
    }
  };

  const removeTask = async (id) => {
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  const value = {
    tasks,
    counts,
    loading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    addTask,
    editTask,
    toggleStatus,
    removeTask,
    refresh: fetchTasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};