"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose dark:prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={{
          h1: ({ node, ...props }) => {
            const id = props.children
              ? String(props.children)
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/[^\w-]/g, "")
              : "";
            return <h1 id={id} {...props} />;
          },
          h2: ({ node, ...props }) => {
            const id = props.children
              ? String(props.children)
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/[^\w-]/g, "")
              : "";
            return <h2 id={id} {...props} />;
          },
          h3: ({ node, ...props }) => {
            const id = props.children
              ? String(props.children)
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/[^\w-]/g, "")
              : "";
            return <h3 id={id} {...props} />;
          },
          pre: ({ node, ...props }) => (
            <div className="overflow-auto rounded-md bg-stone-100 dark:bg-stone-800 p-1 my-4">
              <pre {...props} />
            </div>
          ),
          code: ({ node, className, children, ...props }) => (
            <code className={`${className} p-1 text-sm`} {...props}>
              {children}
            </code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
