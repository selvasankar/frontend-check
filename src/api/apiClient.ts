import axios from "axios";

// Backend base URL
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Inject token into headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // 👈 unified token key
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize errors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || "Something went wrong!";
    return Promise.reject(new Error(msg));
  }
);

export default api;
