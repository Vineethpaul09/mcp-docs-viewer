---
title: "API Reference"
category: "Reference"
---

# API Reference

This document provides a comprehensive reference for the MCP Server API.

## Base URL

All API requests should be made to:

```
http://localhost:3000/api
```

## Authentication

Most endpoints require authentication. Include an API key in the request header:

```
Authorization: Bearer your-api-key
```

## Endpoints

### GET /api/tools

Returns a list of available tools.

**Response:**

```json
{
  "tools": [
    {
      "id": "calculator",
      "name": "Calculator",
      "description": "Performs mathematical calculations",
      "parameters": {
        "expression": {
          "type": "string",
          "description": "Mathematical expression to evaluate"
        }
      }
    },
    {
      "id": "weather",
      "name": "Weather",
      "description": "Gets current weather information",
      "parameters": {
        "location": {
          "type": "string",
          "description": "City name or coordinates"
        }
      }
    }
  ]
}
```

### POST /api/invoke

Invokes a tool with the specified parameters.

**Request:**

```json
{
  "tool": "calculator",
  "parameters": {
    "expression": "2 + 2"
  }
}
```

**Response:**

```json
{
  "result": 4
}
```

## Error Handling

The API returns standard HTTP status codes:

- 200: Success
- 400: Bad request
- 401: Unauthorized
- 404: Resource not found
- 500: Server error

Error responses include a message describing the error:

```json
{
  "error": "Invalid expression"
}
```
