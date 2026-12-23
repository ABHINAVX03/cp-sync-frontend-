import axios from "axios";
import { getToken, clearToken } from "./auth";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      clearToken();
      if (window.location.pathname !== "/") {
        window.location.replace("/");
      }
    }
    return Promise.reject(err);
  }
);

/**
 * Unauthenticated POST helper. Parses backend JSON error bodies cleanly.
 */
export async function publicPost(path, body, signal) {
  if (!API_BASE_URL) {
    throw new Error("API URL is not configured (set VITE_API_URL in .env.local).");
  }
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const err = new Error(data?.error || data?.message || `HTTP ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

// Longer timeout for contest endpoints — parallel fetches on cold caches
// can legitimately take 20–40 seconds on free‑tier hardware.
const CONTEST_TIMEOUT = 45_000;

export const api = {
  // Contest endpoints with generous timeout
  getContests: () =>
    client.get("/contests", { timeout: CONTEST_TIMEOUT }).then((r) => r.data),
  getMyContests: () =>
    client.get("/contests/mine", { timeout: CONTEST_TIMEOUT }).then((r) => r.data),

  getProfile: () => client.get("/user/profile").then((r) => r.data),
  updatePlatforms: (platforms) =>
    client.put("/user/platforms", { platforms }).then((r) => r.data),
  pauseSync: () => client.put("/user/pause").then((r) => r.data),
  resumeSync: () => client.put("/user/resume").then((r) => r.data),
  triggerSync: () =>
    client.post("/sync", null, { timeout: 45000 }).then((r) => r.data),
  getAdminUsers: () => client.get("/admin/users").then((r) => r.data),
  getAdminAccessRequests: () => client.get("/admin/access-requests").then((r) => r.data),
  approveAccessRequest: (id) => client.post(`/admin/approve/${id}`).then((r) => r.data),
  manualApprove: (email) => client.post("/admin/manual-approve", { email }).then((r) => r.data),
  deleteAccount: (email) =>
    client.delete("/user/account", { data: { email } }).then((r) => r.data),
};