import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

function statusLabel(status) {
  if (status === "in_progress") return "In Progress";
  if (status === "completed") return "Completed";
  return "Pending";
}

export default function UserTasksPage({ token }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    try {
      const data = await api.getMyTasks(token);
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function changeStatus(task, status) {
    setError("");
    try {
      await api.updateTaskStatus(task._id, status, token);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleTasks = useMemo(
    () => (filter === "all" ? tasks : tasks.filter((task) => task.status === filter)),
    [tasks, filter]
  );

  return (
    <section>
      <div className="page-header">
        <h2>My Tasks</h2>
        <p>Track your assignments and quickly move work forward.</p>
      </div>
      <div className="row">
        {["all", "pending", "in_progress", "completed"].map((value) => (
          <button key={value} className={`chip ${filter === value ? "active" : ""}`} onClick={() => setFilter(value)}>{value}</button>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {loading &&
          Array.from({ length: 6 }).map((_, index) => (
            <article key={`mytasks-skeleton-${index}`} className="card skeleton-card">
              <span className="skeleton-line medium" />
              <span className="skeleton-line long" />
              <div className="meta-row">
                <span className="skeleton-line badge" />
                <span className="skeleton-line badge" />
              </div>
              <span className="skeleton-line medium" />
            </article>
          ))}
        {!loading && visibleTasks.map((task) => (
          <article key={task._id} className="card task-card">
            <h3 className="task-title">{task.title}</h3>
            <p className="task-description">{task.description}</p>
            <div className="meta-row">
              <span className={`badge status-${String(task.status).replace("_", "-")}`}>{statusLabel(task.status)}</span>
              <span className={`badge priority-${task.priority || "medium"}`}>Priority: {task.priority || "medium"}</span>
            </div>
            {task.status !== "completed" && (
              <div className="task-footer">
                <label className="form-label">
                  Update Status
                <select
                  value={task.status}
                  onChange={(e) => changeStatus(task, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                </label>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
