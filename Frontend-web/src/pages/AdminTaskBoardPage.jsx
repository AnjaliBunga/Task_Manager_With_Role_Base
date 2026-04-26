import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

function statusLabel(status) {
  if (status === "in_progress") return "In Progress";
  if (status === "completed") return "Completed";
  return "Pending";
}

export default function AdminTaskBoardPage({ token }) {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingTaskId, setEditingTaskId] = useState("");
  const [editForm, setEditForm] = useState({ title: "", description: "", priority: "medium", status: "pending", assignedTo: "" });
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    try {
      const [taskData, userData] = await Promise.all([api.getAllTasks(token), api.getAllUsers(token)]);
      setTasks(taskData.tasks || []);
      setUsers(userData.users || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function removeTask(id) {
    setError("");
    try {
      await api.deleteTask(id, token);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  function beginEdit(task) {
    setEditingTaskId(task._id);
    setEditForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "medium",
      status: task.status || "pending",
      assignedTo: task.assignedTo || "",
    });
  }

  function cancelEdit() {
    setEditingTaskId("");
  }

  async function saveTask(id) {
    setError("");
    try {
      await api.updateTask(id, editForm, token);
      setEditingTaskId("");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((task) => {
      const assignee = users.find((u) => u._id === task.assignedTo);
      return String(task.title).toLowerCase().includes(q) || String(task.description).toLowerCase().includes(q) || String(assignee?.name || "").toLowerCase().includes(q);
    });
  }, [tasks, users, query]);

  return (
    <section>
      <div className="page-header">
        <h2>Task Board</h2>
        <p>Manage all tasks with quick updates and clear status visibility.</p>
      </div>
      <input placeholder="Search tasks" value={query} onChange={(e) => setQuery(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {loading &&
          Array.from({ length: 6 }).map((_, index) => (
            <article key={`tasks-skeleton-${index}`} className="card skeleton-card">
              <span className="skeleton-line medium" />
              <span className="skeleton-line long" />
              <div className="meta-row">
                <span className="skeleton-line badge" />
                <span className="skeleton-line badge" />
              </div>
              <span className="skeleton-line short" />
              <span className="skeleton-line medium" />
            </article>
          ))}
        {!loading && visibleTasks.map((task) => {
          const assignee = users.find((u) => u._id === task.assignedTo);
          return (
            <article key={task._id} className="card task-card">
              {editingTaskId === task._id ? (
                <>
                  <label className="form-label">
                    Task Title
                    <input value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} placeholder="Title" />
                  </label>
                  <label className="form-label">
                    Description
                    <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} placeholder="Description" />
                  </label>
                  <label className="form-label">
                    Priority
                    <select value={editForm.priority} onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </label>
                  <label className="form-label">
                    Status
                    <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}>
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </label>
                  <label className="form-label">
                    Assignee
                    <select value={editForm.assignedTo} onChange={(e) => setEditForm({ ...editForm, assignedTo: e.target.value })}>
                      {users.map((user) => (
                        <option key={user._id} value={user._id}>
                          {user.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="row">
                    <button className="btn" onClick={() => saveTask(task._id)}>Update</button>
                    <button className="btn btn-outline" onClick={cancelEdit}>Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="task-title">{task.title}</h3>
                  <p className="task-description">{task.description}</p>
                  <div className="meta-row">
                    <span className={`badge status-${String(task.status).replace("_", "-")}`}>{statusLabel(task.status)}</span>
                    <span className={`badge priority-${task.priority || "medium"}`}>Priority: {task.priority || "medium"}</span>
                  </div>
                  <p className="muted"><strong>Assignee:</strong> {assignee?.name || task.assignedTo}</p>
                  <div className="row">
                    <button className="btn" onClick={() => beginEdit(task)}>Update</button>
                    <button className="btn btn-outline btn-danger" onClick={() => removeTask(task._id)}>Delete Task</button>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
