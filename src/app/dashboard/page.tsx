"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DocumentMeta } from "@/types";
import DocumentCard from "@/components/document-card";
import SearchBar from "@/components/search-bar";
import CategoryFilter from "@/components/category-filter";
import { DocumentCardSkeleton } from "@/components/skeletons";

export default function DashboardPage() {
  const router = useRouter();
  const [documents, setDocuments] = useState<DocumentMeta[]>([]);
  const [filteredDocuments, setFilteredDocuments] = useState<DocumentMeta[]>(
    []
  );
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchDocuments = async () => {
      try {
        const response = await fetch("/api/docs/list");
        const data = await response.json();

        if (data.documents) {
          setDocuments(data.documents);
          setFilteredDocuments(data.documents);

          // Extract unique categories
          const uniqueCategories = [
            "All",
            ...new Set(data.documents.map((doc: DocumentMeta) => doc.category)),
          ] as string[];
          setCategories(uniqueCategories);
        }
      } catch (error) {
        console.error("Error fetching documents:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, [router]);

  useEffect(() => {
    // Filter documents based on category and search query
    let filtered = documents;

    if (selectedCategory !== "All") {
      filtered = filtered.filter((doc) => doc.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (doc) =>
          doc.title.toLowerCase().includes(query) ||
          (doc.description && doc.description.toLowerCase().includes(query))
      );
    }

    setFilteredDocuments(filtered);
  }, [selectedCategory, searchQuery, documents]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">MCP Documentation</h1>
        <p className="text-stone-600 dark:text-stone-400">
          Browse all documentation for the Model Context Protocol Server
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="w-full md:w-1/2">
          <SearchBar
            onSearch={setSearchQuery}
            placeholder="Search documents..."
          />
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <DocumentCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredDocuments.length === 0 ? (
        <div className="text-center p-12 bg-stone-100 dark:bg-stone-800 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">No documents found</h3>
          <p className="text-stone-600 dark:text-stone-400 mb-4">
            Try adjusting your search or category filter.
          </p>
          <Button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
