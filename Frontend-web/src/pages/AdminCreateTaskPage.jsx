import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

export default function AdminCreateTaskPage({ token, user }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", assignedTo: "", priority: "medium" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadUsers() {
    setLoading(true);
    try {
      const data = await api.getAllUsers(token);
      const filtered = (data.users || []).filter((item) => String(item.role).toLowerCase() === "user" && item._id !== user?._id);
      setUsers(filtered);
      if (filtered.length && !form.assignedTo) setForm((prev) => ({ ...prev, assignedTo: filtered[0]._id }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const selectedName = useMemo(() => users.find((u) => u._id === form.assignedTo)?.name || "", [users, form.assignedTo]);

  async function createTask() {
    setError("");
    try {
      await api.createTask(form, token);
      setForm({ ...form, title: "", description: "" });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <div className="page-header">
        <h2>Create Task</h2>
        <p>Create clear assignments with priority and owner details.</p>
      </div>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <div className="card skeleton-card create-task-card">
          <span className="skeleton-line medium" />
          <span className="skeleton-line long" />
          <span className="skeleton-line medium" />
          <span className="skeleton-line long" />
          <span className="skeleton-line short" />
        </div>
      ) : (
      <div className="card form-grid create-task-card">
        <label className="form-label">
          Task Title
          <input placeholder="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </label>
        <label className="form-label">
          Task Description
          <textarea placeholder="Task description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>
        <label className="form-label">
          Priority
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="form-label">
          Assign User
          <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
            {users.map((item) => <option key={item._id} value={item._id}>{item.name} ({item.email})</option>)}
          </select>
        </label>
        <p className="info-note">Assigned To: {selectedName || "No user available"}</p>
        <button className="btn" onClick={createTask}>Publish Task</button>
      </div>
      )}
    </section>
  );
}
