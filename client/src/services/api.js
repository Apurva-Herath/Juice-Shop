import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

// Add token automatically to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("toksen");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
