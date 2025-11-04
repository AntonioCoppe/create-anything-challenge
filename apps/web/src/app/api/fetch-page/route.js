import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const url = searchParams.get("url");

    if (!url) {
      return Response.json({ error: "URL required" }, { status: 400 });
    }

    // Fetch the page
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!response.ok) {
      return Response.json({ error: "Failed to fetch page" }, { status: 400 });
    }

    const html = await response.text();

    // Extract text content (basic cleanup)
    const textContent = html
      .replace(/<script[^>]*>.*?<\/script>/gs, "")
      .replace(/<style[^>]*>.*?<\/style>/gs, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .substring(0, 3000); // Limit to 3000 chars

    return Response.json({ content: textContent });
  } catch (error) {
    console.error("GET /api/fetch-page error:", error);
    return Response.json(
      { error: "Failed to fetch page content" },
      { status: 500 },
    );
  }
}
