import "server-only";
import { Document, DocumentMeta } from "@/types";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

// Define node types locally
interface FileNode {
  name: string;
  type: "file";
  path: string;
  document: DocumentMeta;
}

interface FolderNode {
  name: string;
  type: "folder";
  path: string;
  children: (FolderNode | FileNode)[];
}

// Base path for documentation files
const DOCS_PATH = path.join(process.cwd(), "project-overview");

// Get all document paths
export const getDocumentPaths = (): string[] => {
  const walkDir = (dir: string, fileList: string[] = []): string[] => {
    try {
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
    } catch (error) {
      console.error(`Error reading directory ${dir}:`, error);
    }

    return fileList;
  };

  return walkDir(DOCS_PATH);
};

// Get document metadata for all documents
export const getAllDocuments = (): DocumentMeta[] => {
  const docPaths = getDocumentPaths();

  return docPaths.map((filePath) => {
    try {
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(fileContents);
      const relativePath = filePath.replace(DOCS_PATH, "").replace(/\\/g, "/");
      const id = relativePath.replace(/\//g, "-").replace(/\.md$/, "");

      // Extract the first heading as title if not in frontmatter
      const titleMatch = content.match(/^# (.+)$/m);
      const title =
        data.title ||
        (titleMatch ? titleMatch[1] : path.basename(filePath, ".md"));

      // Use directory as category if not specified in frontmatter
      const category =
        data.category ||
        path.dirname(relativePath).split("/").pop() ||
        "Uncategorized";

      return {
        id,
        title,
        path: relativePath,
        category,
        description: data.description || extractDescription(content),
        lastUpdated: data.lastUpdated || new Date().toISOString(),
        lastModified: data.lastModified || new Date().toISOString(),
      };
    } catch (error) {
      console.error(`Error processing ${filePath}:`, error);
      return {
        id: path.basename(filePath, ".md"),
        title: path.basename(filePath, ".md"),
        path: filePath.replace(DOCS_PATH, "").replace(/\\/g, "/"),
        category: "Error",
        description: "Failed to load document",
        lastModified: new Date().toISOString(),
      };
    }
  });
};

// Get a specific document by path
export const getDocumentByPath = (docPath: string): Document | null => {
  try {
    // Normalize the path - handle both with and without .md extension
    const normalizedPath = docPath.endsWith(".md") ? docPath : `${docPath}.md`;
    const fullPath = path.join(DOCS_PATH, normalizedPath);

    // Check if file exists with normalized path
    if (!fs.existsSync(fullPath)) {
      console.log(`Document not found at path: ${fullPath}`);
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const relativePath = normalizedPath;
    const id = relativePath.replace(/\//g, "-").replace(/\.md$/, "");

    // Extract the first heading as title if not in frontmatter
    const titleMatch = content.match(/^# (.+)$/m);
    const title =
      data.title || (titleMatch ? titleMatch[1] : path.basename(docPath));

    // Use directory as category if not specified in frontmatter
    const category =
      data.category ||
      path.dirname(relativePath).split("/").pop() ||
      "Uncategorized";

    return {
      id,
      title,
      path: relativePath,
      category,
      description: data.description || extractDescription(content),
      lastUpdated: data.lastUpdated || new Date().toISOString(),
      lastModified: data.lastModified || new Date().toISOString(),
      content,
    } as Document;
  } catch (error) {
    console.error(`Error loading document ${docPath}:`, error);
    return null;
  }
};

// Extract a description from the content (first paragraph after the title)
const extractDescription = (content: string): string => {
  // Remove title
  const withoutTitle = content.replace(/^# .+$/m, "").trim();

  // Get first paragraph (text before first empty line)
  const match = withoutTitle.match(/^(.+?)(?:\n\s*\n|$)/);

  if (match) {
    // Remove markdown formatting
    return (
      match[1]
        .replace(/\*\*(.+?)\*\*/g, "$1") // Bold
        .replace(/\*(.+?)\*/g, "$1") // Italic
        .replace(/\[(.+?)\]\(.+?\)/g, "$1") // Links
        .replace(/#{1,6} /g, "") // Headers
        .replace(/`(.+?)`/g, "$1") // Inline code
        .substring(0, 200) + (match[1].length > 200 ? "..." : "")
    );
  }

  return "No description available";
};

// Generate a folder tree structure from the documents
export const getFolderTree = (): FolderNode => {
  const documents = getAllDocuments();
  const root: FolderNode = {
    name: "root",
    type: "folder",
    children: [],
    path: "/",
  };

  documents.forEach((doc) => {
    let relativePath = doc.path;
    if (relativePath.startsWith("/")) {
      relativePath = relativePath.substring(1);
    }

    const parts = relativePath.split("/");
    let currentNode = root;

    // Process folder structure (all parts except the last one, which is the file)
    for (let i = 0; i < parts.length - 1; i++) {
      const folderName = parts[i];
      if (!folderName) continue; // Skip empty parts

      let folderNode = currentNode.children.find(
        (child: FolderNode | FileNode) =>
          child.type === "folder" && child.name === folderName
      ) as FolderNode | undefined;

      if (!folderNode) {
        folderNode = {
          name: folderName,
          type: "folder",
          children: [],
          path: `${
            currentNode.path === "/" ? "" : currentNode.path
          }/${folderName}`,
        };
        currentNode.children.push(folderNode);
      }

      currentNode = folderNode;
    }

    // Add the file node
    const fileName = parts[parts.length - 1].replace(/\.md$/, "");
    const filePath = doc.path.replace(/\.md$/, "");

    // Ensure the path doesn't have a leading slash for consistent navigation
    const normalizedPath = filePath.startsWith("/") ? filePath : `/${filePath}`;

    currentNode.children.push({
      name: fileName,
      type: "file",
      path: normalizedPath,
      document: doc,
    });
  });

  // Sort each level - folders first, then files, alphabetically
  const sortFolderNode = (node: FolderNode) => {
    node.children.sort((a: FolderNode | FileNode, b: FolderNode | FileNode) => {
      // Folders come before files
      if (a.type !== b.type) {
        return a.type === "folder" ? -1 : 1;
      }
      // Same type, sort alphabetically by name
      return a.name.localeCompare(b.name);
    });

    // Recursively sort children
    node.children.forEach((child: FolderNode | FileNode) => {
      if (child.type === "folder") {
        sortFolderNode(child as FolderNode);
      }
    });
  };

  sortFolderNode(root);
  return root;
};
