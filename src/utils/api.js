import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const sendPrompt = async (data) => {
  const res = await axios.post(`${API_BASE}/chat`, data);
  return res.data;
};

export const getChatHistory = async () => {
  const res = await axios.get(`${API_BASE}/chat/history`);
  return res.data;
};
