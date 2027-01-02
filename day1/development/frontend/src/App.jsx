import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/tasks";

const App = () => {
  const [tasks, setTasks] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // NEW STATES
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // GET ALL TASKS
  const getAllTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("searchText", search);
      }

      if (filter !== "All") {
        params.append("status", filter);
      }

      const response = await fetch(
        `${API_URL}/getAllTasks?${params.toString()}`,
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch tasks");
      }

      setTasks(result.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // GET SINGLE TASK
  const getTask = async (id) => {
    try {
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/getTask/${id}`);

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch task");
      }

      setForm({
        title: result.data.title,
        description: result.data.description,
        status: result.data.status,
      });

      setEditId(id);
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  // ADD / UPDATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    try {
      setIsSubmitting(true);
      setError("");
      setSuccess("");

      let response;

      if (editId !== null) {
        response = await fetch(`${API_URL}/updateTask/${editId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });
      } else {
        response = await fetch(`${API_URL}/addTask`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Operation failed");
      }

      setSuccess(result.message);

      setEditId(null);

      setForm({
        title: "",
        description: "",
        status: "Pending",
      });

      await getAllTasks();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  // EDIT TASK
  const handleEdit = (task) => {
    getTask(task.id);
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/deleteTask/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete task");
      }

      setSuccess(result.message);

      if (editId === id) {
        setEditId(null);
        setForm({
          title: "",
          description: "",
          status: "Pending",
        });
      }

      await getAllTasks();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  // FETCH TASKS WHEN SEARCH OR FILTER CHANGES
  useEffect(() => {
    getAllTasks();
  }, [search, filter]);

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Task Manager</h1>
          <p>Manage your daily tasks efficiently.</p>
        </div>

        <span className="task-count">{tasks.length} Tasks</span>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editId ? "Update Task" : "Create New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <label>Description</label>
            <textarea
              placeholder="Enter task description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows="3"
            />

            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              type="submit"
              className="primary-btn"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Please wait..."
                : editId
                  ? "Update Task"
                  : "Add Task"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditId(null);
                  setForm({
                    title: "",
                    description: "",
                    status: "Pending",
                  });
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="tasks-section">
          <div className="tasks-header">
            <h2>Your Tasks</h2>

            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="success-message">
              {success}
              <button onClick={() => setSuccess("")}>×</button>
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="error-message">
              {error}
              <button onClick={() => setError("")}>×</button>
            </div>
          )}

          <div className="filters">
            {["All", "Pending", "In Progress", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="task-list">
            {loading ? (
              <div className="loader">Loading tasks...</div>
            ) : error && tasks.length === 0 ? (
              <p className="empty">Unable to load tasks.</p>
            ) : tasks.length === 0 ? (
              <p className="empty">No tasks found.</p>
            ) : (
              tasks.map((task) => (
                <div className="task-card" key={task.id}>
                  <div className="task-info">
                    <div className="task-title-row">
                      <h3>{task.title}</h3>

                      <span
                        className={`status ${task.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {task.status}
                      </span>
                    </div>

                    <p>{task.description || "No description"}</p>
                  </div>

                  <div className="actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(task)}
                      disabled={deletingId === task.id || isSubmitting}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(task.id)}
                      disabled={deletingId === task.id || isSubmitting}
                    >
                      {deletingId === task.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
