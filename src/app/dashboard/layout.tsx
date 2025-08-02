"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Menu, FileText, User, LogOut, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import FolderTree from "@/components/folder-tree";
import { FolderNode } from "@/types";

const FolderTreeContainer = () => {
  const [folderTree, setFolderTree] = useState<FolderNode | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFolderTree = async () => {
      try {
        const response = await fetch("/api/folder-tree");
        const data = await response.json();
        if (data.data) {
          setFolderTree(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch folder tree:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFolderTree();
  }, []);

  if (loading) {
    return <div className="p-4">Loading folder structure...</div>;
  }

  if (!folderTree) {
    return <div className="p-4">Failed to load folder structure</div>;
  }

  return <FolderTree rootNode={folderTree} />;
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [username, setUsername] = useState<string>("");

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("auth-token");
    if (!token) {
      router.push("/login");
      return;
    }

    const userData = localStorage.getItem("user-data");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setUsername(user.name || "User");
      } catch (e) {
        console.error("Failed to parse user data:", e);
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("auth-token");
    localStorage.removeItem("user-data");
    router.push("/login");
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-white dark:bg-stone-950">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Link href="/dashboard" className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              <span className="font-semibold">MCP Docs</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hidden md:flex"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
            <div className="hidden md:flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="text-sm">{username}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="hidden md:flex items-center gap-1"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-white dark:bg-stone-950 md:hidden overflow-auto">
          <div className="container flex flex-col gap-4 p-4">
            <div className="flex items-center gap-2 p-2">
              <User className="h-4 w-4" />
              <span>{username}</span>
            </div>
            <Separator />
            <div className="py-2">
              <FolderTreeContainer />
            </div>
            <Separator />
            <Button
              variant="ghost"
              className="flex justify-start"
              onClick={toggleTheme}
            >
              {mounted && theme === "dark" ? (
                <Sun className="mr-2 h-4 w-4" />
              ) : (
                <Moon className="mr-2 h-4 w-4" />
              )}
              {mounted && theme === "dark" ? "Light Mode" : "Dark Mode"}
            </Button>
            <Button
              variant="ghost"
              className="flex justify-start"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Sidebar with Folder Tree */}
        <aside className="hidden md:block w-64 border-r bg-white dark:bg-stone-950 p-4 overflow-auto">
          <FolderTreeContainer />
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-stone-50 dark:bg-stone-900">{children}</main>
      </div>

      {/* Footer */}
      <footer className="border-t bg-white dark:bg-stone-950 py-6">
        <div className="container px-4">
          <p className="text-center text-sm text-stone-500">
            &copy; {new Date().getFullYear()} MCP Documentation Viewer. All
            rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
