import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5016/api", // Change to your backend port
});

export default api;
    