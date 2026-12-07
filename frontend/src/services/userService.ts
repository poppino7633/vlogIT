import { API_URL } from "./api";
import { apiRequest } from "./api";

export function getAvatarUrl(userId: string): string {
  return `${API_URL}/api/users/${userId}/avatar`;
}

export async function updateUsername(username: string) {
  return apiRequest("/api/users/me", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username })
  });
}

export async function updateAvatar(file: File) {
  const formData = new FormData();

  formData.append("avatar", file);

  return apiRequest("/api/users/me/avatar", {
    method: "PATCH",
    body: formData
  });
}
