import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

export const loginUser = async (credentials: any) => {
  const { data } = await API.post("/login", credentials);
  return data;
};

export const registerUser = async (userData: any) => {
  const { data } = await API.post("/register", userData);
  return data;
};
