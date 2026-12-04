const API_URL = import.meta.env.VITE_API_URL;

export async function login(email: string, password: string) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    credentials: "include",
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
  const response = await fetch(`${API_URL}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok)
    throw new Error("Logout failed");
}

export async function getCurrentUser() {
  const response = await fetch(`${API_URL}/api/auth/me`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (response.status === 401)
    return null;

  if (!response.ok)
    throw new Error("Failed to fetch current user");
  const data = await response.json();

  console.log("Response status:", response.status);
  console.log("Response body:", data);

  return data;
}
