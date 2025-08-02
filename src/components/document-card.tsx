"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { DocumentMeta } from "@/types";

interface DocumentCardProps {
  document: DocumentMeta;
}

export default function DocumentCard({ document }: DocumentCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full transition-all duration-200 hover:shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl flex items-start gap-2">
          <FileText className="h-5 w-5 mt-1 flex-shrink-0 text-stone-500" />
          <span className="line-clamp-2">{document.title}</span>
        </CardTitle>
        <p className="text-sm text-stone-500 dark:text-stone-400">
          {document.category}
        </p>
      </CardHeader>
      <CardContent className="py-2 flex-grow">
        <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-3">
          {document.description || "No description available."}
        </p>
      </CardContent>
      <CardFooter className="pt-2">
        <Link
          href={`/dashboard${document.path.replace(/\.md$/, "")}`}
          className="w-full"
        >
          <Button className="w-full" variant="default">
            View Document
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
