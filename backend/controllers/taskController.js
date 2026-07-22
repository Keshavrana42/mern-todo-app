const Task = require("../models/Task");


const getTasks = async (req, res) => {
  try {
    const { search, status, sort } = req.query;
    const query = {};

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (status && status !== "All") {
      query.status = status;
    }

    let sortOption = { createdDate: -1 }; 
    if (sort === "oldest") {
      sortOption = { createdDate: 1 };
    } else if (sort === "newest") {
      sortOption = { createdDate: -1 };
    }

    const tasks = await Task.find(query).sort(sortOption);

    const total = await Task.countDocuments();
    const pending = await Task.countDocuments({ status: "Pending" });
    const completed = await Task.countDocuments({ status: "Completed" });

    res.status(200).json({
      tasks,
      counts: { total, pending, completed },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error: error.message });
  }
};


const createTask = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title cannot be empty" });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : "",
      priority: priority || "Medium",
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Failed to create task", error: error.message });
  }
};


const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ message: "Title cannot be empty" });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;

    const updatedTask = await task.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Failed to update task", error: error.message });
  }
};


const toggleStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = task.status === "Pending" ? "Completed" : "Pending";
    const updatedTask = await task.save();

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status", error: error.message });
  }
};


const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully", id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task", error: error.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  toggleStatus,
  deleteTask,
};