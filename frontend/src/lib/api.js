const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || "Bir hata oluştu.");
  }

  return data;
}

export const api = {
  login: (body) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  register: (body) =>
    request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  getUserProfile: (userId) => request(`/api/users/${userId}/profile`),
  updateProfile: (userId, body) =>
    request(`/api/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  getClubs: () => request("/api/clubs"),
  getClub: (id) => request(`/api/clubs/${id}`),
  followClub: (id, userId) =>
    request(`/api/clubs/${id}/follow`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    }),
  unfollowClub: (id, userId) =>
    request(`/api/clubs/${id}/unfollow`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    }),
  getEvents: () => request("/api/events"),
  getEvent: (id) => request(`/api/events/${id}`),
  joinEvent: (id, userId) =>
    request(`/api/events/${id}/join`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    }),
  leaveEvent: (id, userId) =>
    request(`/api/events/${id}/leave`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    }),
};
