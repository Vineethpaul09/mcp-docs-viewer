import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gradient-to-b from-stone-50 to-stone-100 dark:from-stone-950 dark:to-stone-900">
      <main className="flex flex-col items-center max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
        </div>

        <h1 className="text-4xl font-bold mb-4">MCP Documentation Viewer</h1>

        <p className="text-xl mb-8 text-stone-600 dark:text-stone-400 max-w-2xl">
          Get started by editing{" "}
          <code className="bg-stone-200 dark:bg-stone-800 px-1.5 py-0.5 rounded font-mono">
            src/app/page.tsx
          </code>
          . Save and see your changes instantly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Link href="/login">
            <Button size="lg" className="min-w-[160px]">
              Sign In
            </Button>
          </Link>

          <Link href="/signup">
            <Button variant="outline" size="lg" className="min-w-[160px]">
              Sign Up
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="bg-white dark:bg-stone-800 p-6 rounded-lg shadow-sm border border-stone-200 dark:border-stone-700">
            <h2 className="text-xl font-semibold mb-2">
              Documentation Browser
            </h2>
            <p className="text-stone-600 dark:text-stone-400 mb-4">
              Browse all MCP documentation with an intuitive interface. Filter
              by category and search for specific content.
            </p>
          </div>

          <div className="bg-white dark:bg-stone-800 p-6 rounded-lg shadow-sm border border-stone-200 dark:border-stone-700">
            <h2 className="text-xl font-semibold mb-2">Interactive Viewer</h2>
            <p className="text-stone-600 dark:text-stone-400 mb-4">
              View documentation with syntax highlighting, navigation, and a
              responsive layout for all devices.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-16 text-center text-stone-500 dark:text-stone-400">
        <p>Built with Next.js and Tailwind CSS</p>
      </footer>
    </div>
  );
}
