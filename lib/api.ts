// lib/api.ts
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// optional: simple response/error interceptors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // you can enhance logging or transform error here
    return Promise.reject(err);
  }
);

export default api;
