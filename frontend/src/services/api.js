
import axios from "axios";

const api = axios.create({
  baseURL: "https://jobconnect-backend-otzm.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach authentication token to API requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
