import { apiRequest } from "./api";
import type { User } from "../types/user";

export async function login(email: string, password: string) {
  const response = await apiRequest("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok)
    throw new Error("Login failed");

  return await response.json();
}

export async function logout() {
  const response = await apiRequest("/api/auth/logout", {
    method: "POST",
  });

  if (!response.ok)
    throw new Error("Logout failed");
}

export async function getCurrentUser(): Promise<User | null> {
  const response = await apiRequest("/api/auth/me", {
    cache: "no-store",
  });

  if (response.status === 401)
    return null;

  if (!response.ok)
    throw new Error("Failed to fetch current user");

  return await response.json();
}
