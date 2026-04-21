// src/lib/api.ts
const RENDER_URL = "https://booking-api-32n3.onrender.com/api"; 
const LOCAL_URL = "http://localhost:8080/api";

// Use RENDER_URL if you want to test against production
const API_BASE = RENDER_URL;

export const apiRequest = async (endpoint: string, method = "GET", body?: any) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : null,
  });

  return response;
};