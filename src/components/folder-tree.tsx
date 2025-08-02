"use client";

import { FolderNode, FileNode } from "@/types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FolderIcon,
  FileIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FolderTreeProps {
  rootNode: FolderNode;
  className?: string;
}

export const FolderTree = ({ rootNode, className }: FolderTreeProps) => {
  return (
    <div className={cn("text-sm", className)}>
      <div className="pb-1 pt-2 font-semibold">Documents</div>
      <TreeNode node={rootNode} level={0} />
    </div>
  );
};

interface TreeNodeProps {
  node: FolderNode | FileNode;
  level: number;
}

const TreeNode = ({ node, level }: TreeNodeProps) => {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(level < 1); // Auto-expand first level

  const handleToggle = () => {
    if (node.type === "folder") {
      setIsExpanded(!isExpanded);
    }
  };

  const handleNodeClick = () => {
    if (node.type === "file") {
      // Ensure path is correctly formatted
      const formattedPath = node.path.startsWith("/")
        ? node.path
        : `/${node.path}`;
      console.log(`Navigating to: /dashboard${formattedPath}`);
      router.push(`/dashboard${formattedPath}`);
    } else {
      setIsExpanded(!isExpanded);
    }
  };

  const paddingLeft = `${level * 1.25}rem`;

  return (
    <>
      <div
        className={cn(
          "flex items-center py-1 px-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 rounded",
          node.type === "file" && "hover:text-blue-600 dark:hover:text-blue-400"
        )}
        style={{ paddingLeft }}
        onClick={handleNodeClick}
      >
        <div className="mr-1 flex items-center">
          {node.type === "folder" &&
            (isExpanded ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : (
              <ChevronRightIcon className="h-4 w-4" />
            ))}
          {node.type === "folder" && (
            <FolderIcon className="h-4 w-4 text-yellow-500 ml-1" />
          )}
          {node.type === "file" && (
            <FileIcon className="h-4 w-4 text-gray-500" />
          )}
        </div>
        <span className="ml-1 truncate">{node.name}</span>
      </div>

      {node.type === "folder" && isExpanded && (
        <div>
          {node.children.map((childNode, index) => (
            <TreeNode
              key={`${childNode.type}-${childNode.name}-${index}`}
              node={childNode}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default FolderTree;
