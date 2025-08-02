---
title: "Getting Started with MCP Server"
category: "Getting Started"
---

# Getting Started with MCP Server

This guide will help you set up and run the MCP Server locally.

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Basic knowledge of TypeScript and Express

## Installation

1. Clone the repository:

```bash
git clone https://github.com/example/mcp-server.git
cd mcp-server
```

2. Install dependencies:

```bash
npm install
```

3. Build the project:

```bash
npm run build
```

## Running the Server

To start the server in development mode:

```bash
npm run dev
```

The server will be available at `http://localhost:3000`.

## Configuration

The server can be configured using environment variables. Create a `.env` file in the root directory with the following options:

```
PORT=3000
LOG_LEVEL=info
ENABLE_CORS=true
```

## Adding Custom Tools

The MCP Server can be extended with custom tools. To add a new tool:

1. Create a new file in the `src/tools` directory
2. Implement the `Tool` interface
3. Register your tool in `src/tools/index.ts`

For more information, see the [Custom Tools](./custom-tools.md) documentation.
