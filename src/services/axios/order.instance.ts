import axios from "axios";

const OrderInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_ORDER_SERVICE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token automatically on every request
OrderInstance.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default OrderInstance;
