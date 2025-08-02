"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home, FileText } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center text-sm mb-6 text-stone-500 overflow-x-auto whitespace-nowrap pb-2">
      <Link
        href="/dashboard"
        className="flex items-center hover:text-stone-800 dark:hover:text-stone-200"
      >
        <Home size={16} className="mr-1" />
        Dashboard
      </Link>

      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={16} className="mx-2 flex-shrink-0" />
          {item.href ? (
            <Link
              href={item.href}
              className="flex items-center hover:text-stone-800 dark:hover:text-stone-200"
            >
              {item.icon && <span className="mr-1">{item.icon}</span>}
              {item.label}
            </Link>
          ) : (
            <span className="text-stone-800 dark:text-stone-200 flex items-center">
              {item.icon && <span className="mr-1">{item.icon}</span>}
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
