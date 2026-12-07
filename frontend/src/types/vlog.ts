import type { PublicUser } from "./user";

export interface Vlog {
  _id: string;
  title: string;
  description: string;
  tags: string[];

  author: PublicUser | null;

  duration: number;
  width: number;
  height: number;

  createdAt: string;
  updatedAt: string;
}

export interface CreateVlogData {
  title: string;
  description: string;
  tags: string[];
  video: File;
}

export interface UpdateVlogData {
  title?: string;
  description?: string;
  tags?: string[];
}
