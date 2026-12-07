export interface User {
  _id: string;
  email: string;
  username: string;
  avatar?: string | null;
}

export interface PublicUser {
  _id: string;
  username: string;
}
