import {
  type Document,
  type DocumentMeta,
  type TableOfContentsItem,
} from "@/types";
import matter from "gray-matter";
import fs from "fs";
import path from "path";

// Base path for documentation files
const DOCS_PATH = path.join(process.cwd(), "..", "project-overview");

// Get all document paths
export const getDocumentPaths = (): string[] => {
  const walkDir = (dir: string, fileList: string[] = []): string[] => {
    const files = fs.readdirSync(dir);

    files.forEach((file) => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        walkDir(filePath, fileList);
      } else if (file.endsWith(".md")) {
        fileList.push(filePath);
      }
    });

    return fileList;
  };

  return walkDir(DOCS_PATH);
};

// Get document metadata for all documents
export const getAllDocuments = (): DocumentMeta[] => {
  const docPaths = getDocumentPaths();

  return docPaths.map((filePath) => {
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);
    const relativePath = filePath.replace(DOCS_PATH, "").replace(/\\/g, "/");
    const id = relativePath.replace(/\//g, "-").replace(/\.md$/, "");

    // Extract the first heading as title if not in frontmatter
    const titleMatch = content.match(/^# (.+)$/m);
    const title =
      data.title ||
      (titleMatch ? titleMatch[1] : path.basename(filePath, ".md"));

    // Get the first paragraph as description if not in frontmatter
    const descriptionMatch = content.match(/^(?:# .+\n+)?((?:.+\n)+?)(?:\n|$)/);
    const description =
      data.description || (descriptionMatch ? descriptionMatch[1].trim() : "");

    // Determine category based on directory structure
    const category =
      path.dirname(relativePath) === "/"
        ? "Root"
        : path.dirname(relativePath).split("/")[1] || "General";

    return {
      id,
      title,
      path: relativePath,
      category,
      lastModified: new Date(fs.statSync(filePath).mtime).toISOString(),
      description:
        description.length > 160
          ? description.substring(0, 157) + "..."
          : description,
    };
  });
};

// Get a specific document by path
export const getDocumentByPath = (docPath: string): Document | null => {
  try {
    const fullPath = path.join(DOCS_PATH, docPath);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const relativePath = fullPath.replace(DOCS_PATH, "").replace(/\\/g, "/");
    const id = relativePath.replace(/\//g, "-").replace(/\.md$/, "");

    // Extract the first heading as title if not in frontmatter
    const titleMatch = content.match(/^# (.+)$/m);
    const title =
      data.title ||
      (titleMatch ? titleMatch[1] : path.basename(fullPath, ".md"));

    // Determine category based on directory structure
    const category =
      path.dirname(relativePath) === "/"
        ? "Root"
        : path.dirname(relativePath).split("/")[1] || "General";

    return {
      id,
      title,
      path: relativePath,
      category,
      lastModified: new Date(fs.statSync(fullPath).mtime).toISOString(),
      content,
    };
  } catch (error) {
    console.error("Error getting document:", error);
    return null;
  }
};

// Generate table of contents from markdown content
export const generateTableOfContents = (
  content: string
): TableOfContentsItem[] => {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const matches = [...content.matchAll(headingRegex)];

  const toc: TableOfContentsItem[] = [];
  const stack: TableOfContentsItem[][] = [toc];

  matches.forEach((match) => {
    const level = match[1].length;
    const title = match[2].trim();
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    const item: TableOfContentsItem = {
      id,
      title,
      level,
      children: [],
    };

    // Ensure we have enough levels in our stack
    while (stack.length < level) {
      if (stack[stack.length - 1].length === 0) {
        // If the current level has no items, add a placeholder
        stack[stack.length - 1].push({
          id: `placeholder-${stack.length}`,
          title: "Untitled",
          level: stack.length,
          children: [],
        });
      }

      // Get the last item in the current level and push its children to the stack
      const lastItem =
        stack[stack.length - 1][stack[stack.length - 1].length - 1];
      stack.push(lastItem.children || []);
    }

    // If we have too many levels, pop the stack
    while (stack.length > level) {
      stack.pop();
    }

    // Add the item to the current level
    stack[stack.length - 1].push(item);
  });

  return toc;
};
