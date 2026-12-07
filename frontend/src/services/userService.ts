import { API_URL } from "./api";

export function getAvatarUrl(userId: string): string {
  return `${API_URL}/api/users/${userId}/avatar`;
}
