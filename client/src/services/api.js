import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://bookshop-api-er7t.onrender.com/api";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Simple interceptor for logging / could extend to auth later
api.interceptors.response.use(
  (r) => r,
  (err) => {
    console.error(
      "[API ERROR]",
      err?.response?.status,
      err?.response?.data || err.message
    );
    return Promise.reject(err);
  }
);

export default api;
