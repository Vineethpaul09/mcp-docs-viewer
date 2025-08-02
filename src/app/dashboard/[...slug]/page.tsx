"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Home, FileText, ChevronRight, Book } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { extractTableOfContents } from "@/lib/markdown-utils";
import { Document, TableOfContentsItem } from "@/types";

export default function DocumentPage() {
  const params = useParams();
  const router = useRouter();
  const [content, setContent] = useState<string>("");
  const [toc, setToc] = useState<TableOfContentsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [title, setTitle] = useState<string>("");
  const [category, setCategory] = useState<string>("");

  // Get the full path from the catchall params
  const path = Array.isArray(params.slug) ? `/${params.slug.join("/")}` : `/`;

  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchDocument = async () => {
      setLoading(true);
      try {
        // Normalize the path - remove leading slash and add .md extension if not present
        const normalizedPath = path.startsWith("/") ? path.substring(1) : path;
        const docPath = normalizedPath.endsWith(".md")
          ? normalizedPath
          : `${normalizedPath}.md`;

        console.log(`Fetching document at path: ${docPath}`);

        const response = await fetch(
          `/api/docs/get?path=${encodeURIComponent(docPath)}`
        );

        if (!response.ok) {
          console.error(
            `Failed to fetch document: ${response.status} ${response.statusText}`
          );
          throw new Error("Document not found");
        }

        const data = await response.json();
        if (data.document) {
          setContent(data.document.content);
          setTitle(data.document.title);
          setCategory(data.document.category);

          // Extract table of contents
          const extractedToc = extractTableOfContents(data.document.content);
          setToc(extractedToc);
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [path, router]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center text-sm mb-6 text-stone-500">
        <Link
          href="/dashboard"
          className="flex items-center hover:text-stone-800 dark:hover:text-stone-200"
        >
          <Home size={16} className="mr-1" />
          Dashboard
        </Link>
        <ChevronRight size={16} className="mx-2" />
        <span className="text-stone-800 dark:text-stone-200 flex items-center">
          <FileText size={16} className="mr-1" />
          {loading ? "Loading..." : title}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Table of Contents */}
        <div className="order-2 lg:order-1 lg:col-span-1">
          <div className="sticky top-8">
            <div className="bg-white dark:bg-stone-900 rounded-lg border p-4 mb-4">
              <h3 className="text-lg font-medium flex items-center mb-2">
                <Book size={18} className="mr-2" />
                Table of Contents
              </h3>
              <Separator className="mb-4" />

              {loading ? (
                <>
                  <Skeleton className="h-4 w-full mb-3" />
                  <Skeleton className="h-4 w-5/6 mb-3" />
                  <Skeleton className="h-4 w-4/6 mb-3" />
                  <Skeleton className="h-4 w-full mb-3" />
                  <Skeleton className="h-4 w-3/4" />
                </>
              ) : toc.length > 0 ? (
                <ScrollArea className="h-[calc(100vh-300px)]">
                  <div className="space-y-1">
                    {toc.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`text-left w-full px-2 py-1 rounded hover:bg-stone-100 dark:hover:bg-stone-800 text-sm ${
                          item.level === 1 ? "font-medium" : "pl-4"
                        } ${item.level === 3 ? "pl-6 text-xs" : ""}`}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <p className="text-sm text-stone-500">
                  No table of contents available
                </p>
              )}
            </div>

            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                <ArrowLeft size={16} className="mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="order-1 lg:order-2 lg:col-span-3">
          <div className="bg-white dark:bg-stone-900 rounded-lg border p-6">
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
