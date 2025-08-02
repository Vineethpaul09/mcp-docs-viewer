// Auth Types
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Document Types
export interface DocumentMeta {
  id: string;
  title: string;
  path: string;
  category: string;
  description: string;
  lastUpdated?: string;
  lastModified: string;
}

export interface Document extends DocumentMeta {
  content: string;
}

// Folder Tree Types
export interface FileNode {
  name: string;
  type: "file";
  path: string;
  document: DocumentMeta;
}

export interface FolderNode {
  name: string;
  type: "folder";
  path: string;
  children: (FolderNode | FileNode)[];
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Table of Contents Types
export interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
  children?: TableOfContentsItem[];
}
