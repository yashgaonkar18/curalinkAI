import axios from "axios";
import type { ResponseData } from "../types";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const parsed = JSON.parse(userInfo);
        if (parsed.token) {
            config.headers.Authorization = `Bearer ${parsed.token}`;
        }
    }
    return config;
});

export const sendQuery = async (data: {
  query: string;
  disease: string;
}): Promise<ResponseData> => {
  const res = await API.post("/query", data);
  return res.data;
};