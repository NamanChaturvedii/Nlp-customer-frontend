import { router } from "expo-router";
import { getToken, logout } from "./authStorage";

const API_BASE = process.env.EXPO_PUBLIC_API_BASE;



export async function login(email: string, password: string) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Invalid Credentials");
  }

  return data; 
}


export async function authFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  const token = await getToken();

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  });


  if (
    response.status === 401 ||
    response.status === 403 ||
    response.status === 500
  ) {
    await logout();
    router.replace("/login");

    return Promise.reject("SESSION_EXPIRED");
  }

  return response;
}

