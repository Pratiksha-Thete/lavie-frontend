import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5050/api"
});

// Automatically attach customer JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("customerToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;