import { API_URL, apiRequest } from "./api";

import type {
  Vlog,
  CreateVlogData,
  UpdateVlogData,
} from "../types/vlog";

async function checkResponse(response: Response) {
  if (response.ok)
    return;

  const data = await response.json().catch(() => null);

  throw new Error(
    data?.message ?? `Request failed (${response.status})`
  );
}

export async function getVlogs(): Promise<Vlog[]> {
  const response = await apiRequest("/api/vlogs");

  await checkResponse(response);

  return await response.json();
}

export async function getVlog(id: string): Promise<Vlog> {
  const response = await apiRequest(`/api/vlogs/${id}`);

  await checkResponse(response);

  return await response.json();
}

export async function getUserVlogs(
  userId: string
): Promise<Vlog[]> {
  const vlogs = await getVlogs();

  return vlogs.filter(vlog => vlog.author?._id === userId);
}

export function getVideoUrl(id: string): string {
  return `${API_URL}/api/vlogs/${id}/video`;
}

export function getThumbnailUrl(id: string): string {
  return `${API_URL}/api/vlogs/${id}/thumbnail`;
}

export async function createVlog(
  data: CreateVlogData
): Promise<Vlog> {
  const formData = new FormData();

  formData.append("title", data.title);
  formData.append("description", data.description);
  formData.append("tags", JSON.stringify(data.tags));
  formData.append("video", data.video);

  const response = await apiRequest("/api/vlogs", {
    method: "POST",
    body: formData,
  });

  await checkResponse(response);

  const created = await response.json();

  return await getVlog(created._id);
}

export async function updateVlog(
  id: string,
  data: UpdateVlogData
): Promise<Vlog> {
  const response = await apiRequest(`/api/vlogs/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  await checkResponse(response);

  return await getVlog(id);
}

export async function deleteVlog(id: string): Promise<void> {
  const response = await apiRequest(`/api/vlogs/${id}`, {
    method: "DELETE",
  });

  await checkResponse(response);
}
