# To-Do List Application (MERN Stack)           
🔗Live Demo: https://mern-todo-app-lemon.vercel.app
🔗Backend API: https://mern-todo-app-11sk.onrender.com

 
A full-stack task manager built with MongoDB, Express, React, and Node.js.
Tasks are stored in MongoDB and every change (add, edit, delete, complete)
is reflected on the frontend immediately.

## Features

- Add, edit, delete tasks
- Mark tasks as Completed / Pending (and back again)
- Each task has a title, description, status, priority, and created date
- Live counts of Total / Pending / Completed tasks
- Empty-state message when there are no tasks
- Title validation — empty titles are rejected on both the client and the API
- Search tasks by title
- Filter by All / Pending / Completed
- Sort by newest or oldest
- Task priority (Low / Medium / High)
- Confirmation dialog before deleting a task
- Toast notifications for add / update / delete actions
- Fully responsive layout

## Tech Stack

- Frontend: React (Vite), Context API for state management, Axios, react-toastify
- Backend: Node.js, Express
- Database: MongoDB with Mongoose

## Project Structure

todo-app/
├── backend/
│ ├── config/db.js # MongoDB connection
│ ├── controllers/taskController.js
│ ├── models/Task.js # Mongoose schema
│ ├── routes/taskRoutes.js
│ ├── server.js # Express entry point
│ └── package.json
└── frontend/
├── src/
│ ├── components/ # TaskForm, TaskItem, TaskList, TaskStats, Toolbar, ConfirmModal
│ ├── context/TaskContext.jsx # Context API store (fetches + mutates tasks)
│ ├── styles/index.css
│ ├── App.jsx
│ └── main.jsx
├── index.html
└── package.json


## Prerequisites

- Node.js (v18 or later recommended)
- A MongoDB instance — either a local MongoDB server or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Keshavrana42/mern-todo-app.git
cd mern-todo-app
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

PORT=5000
MONGO_URI=your_mongodb_connection_string_here


Start the API:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` with:
VITE_API_URL=http://localhost:5000/api

Start the dev server:

```bash
npm run dev
```

The app will run at `http://localhost:5173`.

### 4. Use the app

Open `http://localhost:5173` in your browser. Add a task, mark it complete, edit it, filter and search the list, and delete it — every action is saved to MongoDB and reflected in the UI right away.

## API Reference

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint          | Description                                   |
|--------|-------------------|------------------------------------------------|
| GET    | `/tasks`          | List tasks. Query params: `search`, `status`, `sort` (`newest`/`oldest`) |
| POST   | `/tasks`          | Create a task. Body: `{ title, description, priority }` |
| PUT    | `/tasks/:id`      | Update a task. Body: any of `{ title, description, status, priority }` |
| PATCH  | `/tasks/:id/status` | Toggle a task between Pending and Completed |
| DELETE | `/tasks/:id`      | Delete a task                                  |

`GET /tasks` also returns task counts:

```json
{
  "tasks": [...],
  "counts": { "total": 5, "pending": 3, "completed": 2 }
}
```

## Notes

- Title validation happens both client-side (the Add/Edit form blocks empty titles) and server-side (the API rejects empty titles with a 400 response), so the rule holds even if the API is called directly.
- `createdDate` is set automatically by Mongoose timestamps and never changes after creation, even when a task is later edited.
