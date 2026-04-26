import { useMemo, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { getStoredAuth, saveAuth, clearAuth } from "./services/authStorage";
import { api } from "./services/api";
import { AdminCreateTaskPage, AdminTaskBoardPage, AdminUsersPage, LoginPage, ProfilePage, UserTasksPage } from "./pages";

function ProtectedRoute({ token, children }) {
  return token ? children : <Navigate to="/login" replace />;
}

function AppLayout({ user, onLogout, children }) {
  const isAdmin = String(user?.role || "").toLowerCase() === "admin";
  const navLinks = isAdmin
    ? [{ to: "/admin/create-task", label: "Create Task" }, { to: "/admin/task-board", label: "Task Board" }, { to: "/admin/users", label: "Team Directory" }]
    : [{ to: "/my-tasks", label: "My Tasks" }];

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Task Assignment Portal</h1>
        <button className="btn btn-outline" onClick={onLogout}>Sign Out</button>
      </header>
      <nav className="tabs">
        {navLinks.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
        <Link to="/profile">My Profile</Link>
      </nav>
      <main className="content">{children}</main>
    </div>
  );
}

export default function App() {
  const initial = useMemo(() => getStoredAuth(), []);
  const [token, setToken] = useState(initial.token);
  const [user, setUser] = useState(initial.user);
  const navigate = useNavigate();
  const location = useLocation();

  async function handleLogin(email, password) {
    const res = await api.login({ email, password });
    setToken(res.token);
    setUser(res.user);
    saveAuth(res.token, res.user);
    const isAdmin = String(res.user?.role || "").toLowerCase() === "admin";
    navigate(isAdmin ? "/admin/create-task" : "/my-tasks", { replace: true });
  }

  function handleLogout() {
    setToken("");
    setUser(null);
    clearAuth();
    navigate("/login", { replace: true });
  }

  return (
    <Routes>
      <Route path="/login" element={token ? <Navigate to={String(user?.role || "").toLowerCase() === "admin" ? "/admin/create-task" : "/my-tasks"} replace /> : <LoginPage onLogin={handleLogin} />} />
      <Route
        path="*"
        element={
          <ProtectedRoute token={token}>
            <AppLayout user={user} onLogout={handleLogout}>
              <Routes>
                <Route path="/profile" element={<ProfilePage user={user} />} />
                <Route path="/my-tasks" element={<UserTasksPage token={token} user={user} />} />
                <Route path="/admin/create-task" element={<AdminCreateTaskPage token={token} user={user} />} />
                <Route path="/admin/task-board" element={<AdminTaskBoardPage token={token} user={user} />} />
                <Route path="/admin/users" element={<AdminUsersPage token={token} />} />
                <Route path="*" element={<Navigate to={location.pathname.startsWith("/admin") ? "/admin/create-task" : "/my-tasks"} replace />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
