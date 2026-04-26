const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.msg || "Request failed");
  }
  return data;
}

async function request(path, options = {}, token = "") {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  return parseResponse(response);
}

export const api = {
  signUp: (body) => request("/role/signup", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/role/login", { method: "POST", body: JSON.stringify(body) }),
  getMyTasks: (token) => request("/task", {}, token),
  getAllTasks: (token) => request("/task/all", {}, token),
  createTask: (body, token) => request("/task", { method: "POST", body: JSON.stringify(body) }, token),
  updateTask: (id, body, token) => request(`/task/${id}`, { method: "PUT", body: JSON.stringify(body) }, token),
  updateTaskStatus: (id, status, token) =>
    request(`/task/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }, token),
  deleteTask: (id, token) => request(`/task/${id}`, { method: "DELETE" }, token),
  getAllUsers: (token) => request("/role/allusers", {}, token),
  updateUser: (id, body, token) => request(`/role/user/${id}`, { method: "PUT", body: JSON.stringify(body) }, token),
  deleteUser: (id, token) => request(`/role/user/${id}`, { method: "DELETE" }, token),
};
