import { useState } from "react";
import { api } from "../services/api";

export default function LoginPage({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", track: "MERN stack" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function submit() {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      if (isSignUp) {
        await api.signUp(form);
        setIsSignUp(false);
        setMessage("Account created. Please sign in.");
      } else {
        await onLogin(form.email.trim(), form.password);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="center-page">
      <div className="card auth-card">
        <h2 className="auth-title">{isSignUp ? "Create Account" : "Welcome Back"}</h2>
        <p className="auth-subtitle">{isSignUp ? "Register to start managing your tasks." : "Sign in to continue to your task workspace."}</p>
        <div className="auth-form">
          {isSignUp && <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {isSignUp && (
            <select value={form.track} onChange={(e) => setForm({ ...form, track: e.target.value })}>
              <option>MERN stack</option>
              <option>React Native</option>
            </select>
          )}
        </div>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button className="btn" onClick={submit} disabled={loading}>{loading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}</button>
        <button className="link-btn" onClick={() => setIsSignUp(!isSignUp)}>
          {isSignUp ? "Already registered? Sign In" : "New here? Create account"}
        </button>
      </div>
    </div>
  );
}
