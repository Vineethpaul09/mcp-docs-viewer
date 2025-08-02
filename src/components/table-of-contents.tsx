"use client";

import React from "react";
import { Book } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TableOfContentsItem } from "@/types";

interface TableOfContentsProps {
  items: TableOfContentsItem[];
  onItemClick: (id: string) => void;
}

export default function TableOfContents({
  items,
  onItemClick,
}: TableOfContentsProps) {
  return (
    <div className="bg-white dark:bg-stone-900 rounded-lg border p-4">
      <h3 className="text-lg font-medium flex items-center mb-2">
        <Book size={18} className="mr-2" />
        Table of Contents
      </h3>
      <Separator className="mb-4" />

      {items.length > 0 ? (
        <ScrollArea className="h-[calc(100vh-300px)]">
          <div className="space-y-1">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => onItemClick(item.id)}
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
        <p className="text-sm text-stone-500">No table of contents available</p>
      )}
    </div>
  );
}
