# MCP Documentation Viewer

A modern web application for viewing MCP Server documentation, built with Next.js and ShadCN UI components.

## Features

- **Authentication**: Secure email/password login
- **Document Dashboard**: Grid layout of document cards
- **Markdown Rendering**: View documentation with syntax highlighting
- **Responsive Design**: Mobile-friendly interface
- **Search**: Find documents quickly
- **Dark/Light Mode**: Toggle between dark and light themes

## Project Structure

```
mcp-docs-viewer/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── dashboard/
│   │   │   └── [[...documentPath]]/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   └── documents/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── auth/
│   │   ├── docs/
│   │   └── layout/
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── markdown.ts
│   │   └── utils.ts
│   └── types/
└── public/
```

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Authentication Flow

1. User arrives at login page
2. After successful login, user is redirected to dashboard
3. JWT is stored for session management
4. Protected routes check for authentication

## Document Rendering Process

1. Documents are loaded from the filesystem
2. Markdown is parsed and processed
3. Content is rendered with syntax highlighting
4. Table of contents is generated automatically
