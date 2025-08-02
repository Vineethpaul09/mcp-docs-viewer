// This file is for client-side utilities that don't use Node.js APIs

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
  children?: TableOfContentsItem[];
}

// Extract table of contents from markdown content
export function extractTableOfContents(content: string): TableOfContentsItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const matches = [...content.matchAll(headingRegex)];

  const toc: TableOfContentsItem[] = [];

  matches.forEach((match) => {
    const level = match[1].length;
    const title = match[2].trim();
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    toc.push({
      id,
      title,
      level,
    });
  });

  return toc;
}
