import axios from "axios";

const api = axios.create({
  baseURL: "https://bull.vrushtisolarenergy.in/api",
});

export default api;
