import { getDocumentByPath } from "@/lib/server/markdown";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Get the path from the URL
    const url = new URL(request.url);
    const path = url.searchParams.get("path");

    if (!path) {
      return NextResponse.json(
        { error: "Path parameter is required" },
        { status: 400 }
      );
    }

    // Remove leading and trailing slashes for consistency
    const normalizedPath = path.replace(/^\/+|\/+$/g, "");
    console.log(`Fetching document with normalized path: ${normalizedPath}`);

    const document = getDocumentByPath(normalizedPath);

    if (!document) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ document });
  } catch (error) {
    console.error("Error fetching document:", error);
    return NextResponse.json(
      { error: "Failed to fetch document" },
      { status: 500 }
    );
  }
}
