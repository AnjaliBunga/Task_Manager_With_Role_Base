const AUTH_KEY = "task_app_auth";

export function getStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return { token: "", user: null };
    const parsed = JSON.parse(raw);
    return { token: parsed.token || "", user: parsed.user || null };
  } catch {
    return { token: "", user: null };
  }
}

export function saveAuth(token, user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify({ token, user }));
}

export function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}
