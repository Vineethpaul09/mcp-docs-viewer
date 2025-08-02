"use client";

import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-white dark:bg-stone-950 py-6">
      <div className="container px-4">
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-1 text-sm text-stone-500">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>for MCP Server Documentation</span>
          </div>
          <p className="text-center text-xs text-stone-500">
            &copy; {new Date().getFullYear()} MCP Documentation Viewer. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
