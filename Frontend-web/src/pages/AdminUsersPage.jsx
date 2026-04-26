import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

export default function AdminUsersPage({ token }) {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadUsers() {
    setLoading(true);
    try {
      const data = await api.getAllUsers(token);
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function deleteUser(user) {
    if (String(user.role).toLowerCase() === "admin") return;
    setError("");
    try {
      await api.deleteUser(user._id, token);
      await loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((item) => String(item.name).toLowerCase().includes(q) || String(item.email).toLowerCase().includes(q));
  }, [users, query]);

  return (
    <section>
      <div className="page-header">
        <h2>Team Directory</h2>
        <p>Browse teammates by role, track, and contact details.</p>
      </div>
      <input className="directory-search" placeholder="Search users" value={query} onChange={(e) => setQuery(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {loading &&
          Array.from({ length: 6 }).map((_, index) => (
            <article key={`users-skeleton-${index}`} className="card skeleton-card">
              <span className="skeleton-line medium" />
              <span className="skeleton-line long" />
              <span className="skeleton-line badge" />
              <span className="skeleton-line short" />
              <span className="skeleton-line medium" />
            </article>
          ))}
        {visibleUsers.map((user) => (
          <article key={user._id} className="card user-card">
            <div className="user-card-head">
              <h3>{user.name}</h3>
              <span className={`badge ${String(user.role).toLowerCase() === "admin" ? "priority-high" : "priority-medium"}`}>
                {user.role}
              </span>
            </div>
            <p className="user-email">{user.email}</p>
            <div className="user-meta">
              {String(user.role).toLowerCase() !== "admin" && (
                <span className="muted"><strong>Track:</strong> {user.track || "N/A"}</span>
              )}
            </div>
            {String(user.role).toLowerCase() !== "admin" && (
              <button className="btn btn-outline" onClick={() => deleteUser(user)}>Delete User</button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
