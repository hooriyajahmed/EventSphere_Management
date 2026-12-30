const BASE = (process.env.REACT_APP_API_URL || "http://localhost:5000/api").replace(/\/$/, "");
export const ADMIN_TOKEN_KEY = "eventsphere-admin-token";

export async function adminRequest(path, token, method = "GET", body) {
  const response = await fetch(BASE + path, {
    method,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || "Request failed (" + response.status + ")");
    error.status = response.status;
    throw error;
  }
  return data;
}

export const adminLogin = (email, password) => adminRequest("/auth/login", null, "POST", { email, password });
