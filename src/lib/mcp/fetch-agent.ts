"use server";

/**
 * MCP Fetch Agent
 *
 * This module provides functionality to fetch content from URLs with
 * various options for processing and transformation.
 */

export interface FetchOptions {
  maxLength?: number;
  raw?: boolean;
  startIndex?: number;
}

export interface FetchResult {
  content: string;
  truncated: boolean;
  contentLength: number;
  url: string;
  contentType?: string;
}

/**
 * Fetches content from a URL with various options
 *
 * @param url The URL to fetch
 * @param options Fetch options
 * @returns The fetch result
 */
export async function fetchUrl(
  url: string,
  options: FetchOptions = {}
): Promise<FetchResult> {
  const { maxLength = 5000, raw = false, startIndex = 0 } = options;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "MCP-Docs-Viewer/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch URL: ${response.status} ${response.statusText}`
      );
    }

    const contentType = response.headers.get("content-type") || "";
    let content = "";

    if (raw) {
      // Return raw HTML content
      content = await response.text();
    } else if (contentType.includes("application/json")) {
      // Format JSON content
      const json = await response.json();
      content = JSON.stringify(json, null, 2);
    } else {
      // Extract meaningful text content from HTML
      const text = await response.text();
      content = extractContentFromHtml(text);
    }

    // Apply start index and max length limits
    const slicedContent = content.slice(startIndex, startIndex + maxLength);

    return {
      content: slicedContent,
      truncated: content.length > startIndex + maxLength,
      contentLength: content.length,
      url,
      contentType,
    };
  } catch (error) {
    throw new Error(
      `Error fetching URL: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}

/**
 * Extract meaningful content from HTML
 * Simple implementation that can be improved with a proper HTML parser
 */
function extractContentFromHtml(html: string): string {
  // Remove script and style tags
  let text = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "");

  // Remove HTML tags and decode HTML entities
  text = text
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");

  // Remove excessive whitespace
  text = text.replace(/\s+/g, " ").trim();

  return text;
}

/**
 * Converts content from various formats to markdown
 */
export async function convertToMarkdown(uri: string): Promise<string> {
  try {
    // Handle different URI schemes
    if (uri.startsWith("http:") || uri.startsWith("https:")) {
      const { content } = await fetchUrl(uri);
      return `# Content from ${uri}\n\n${content}`;
    } else if (uri.startsWith("file:")) {
      // Handle file URI - would need appropriate permissions
      throw new Error("File URI handling not implemented for security reasons");
    } else if (uri.startsWith("data:")) {
      // Handle data URI
      const dataContent = decodeDataUri(uri);
      return `# Embedded Data\n\n${dataContent}`;
    } else {
      throw new Error(`Unsupported URI scheme: ${uri}`);
    }
  } catch (error) {
    throw new Error(
      `Error converting to markdown: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}

/**
 * Decode data URI to extract content
 */
function decodeDataUri(uri: string): string {
  try {
    const matches = uri.match(/^data:([^,]+),(.*)$/);
    if (!matches) {
      throw new Error("Invalid data URI format");
    }

    const [, mimeType, encodedData] = matches;
    let content = "";

    if (mimeType.endsWith(";base64")) {
      // Base64 encoded content
      content = atob(encodedData);
    } else {
      // URL encoded content
      content = decodeURIComponent(encodedData);
    }

    return content;
  } catch (error) {
    throw new Error(
      `Error decoding data URI: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}
