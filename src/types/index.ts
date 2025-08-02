export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

export interface Document {
  id: string;
  title: string;
  path: string;
  category: string;
  lastModified: string;
  content: string;
}

export interface DocumentMeta {
  id: string;
  title: string;
  path: string;
  category: string;
  lastModified: string;
  description?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
  children?: TableOfContentsItem[];
}
