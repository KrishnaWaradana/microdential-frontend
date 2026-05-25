import axios from "axios";

const UserInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_USER_SERVICE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token automatically on every request
UserInstance.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default UserInstance;
