import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://chat-app-2-rm5e.onrender.com/api",
  withCredentials: true,
});
