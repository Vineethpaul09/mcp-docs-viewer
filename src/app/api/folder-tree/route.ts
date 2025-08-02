import { getFolderTree } from "@/lib/server/markdown";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const folderTree = getFolderTree();
    return NextResponse.json({ data: folderTree });
  } catch (error) {
    console.error("Error fetching folder tree:", error);
    return NextResponse.json(
      { error: "Failed to fetch folder tree" },
      { status: 500 }
    );
  }
}
