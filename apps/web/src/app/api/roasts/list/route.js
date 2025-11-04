import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "user"; // 'user', 'public', 'top'
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    const session = await auth();
    const userId = session?.user?.id;

    let query;

    if (type === "user" && userId) {
      query = await sql`
        SELECT 
          id,
          user_id,
          page_url,
          screenshot_url,
          roast_text,
          fixes,
          is_public,
          anonymized_name,
          likes_count,
          views_count,
          created_at
        FROM roasts
        WHERE user_id = ${userId}
        ORDER BY created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;
    } else if (type === "public") {
      query = await sql`
        SELECT 
          id,
          user_id,
          page_url,
          screenshot_url,
          roast_text,
          fixes,
          is_public,
          anonymized_name,
          likes_count,
          views_count,
          created_at
        FROM roasts
        WHERE is_public = true
        ORDER BY created_at DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;
    } else if (type === "top") {
      query = await sql`
        SELECT 
          id,
          user_id,
          page_url,
          screenshot_url,
          roast_text,
          fixes,
          is_public,
          anonymized_name,
          likes_count,
          views_count,
          created_at
        FROM roasts
        WHERE is_public = true
        ORDER BY likes_count DESC, views_count DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `;
    }

    return Response.json(query || []);
  } catch (error) {
    console.error("GET /api/roasts/list error:", error);
    return Response.json({ error: "Failed to fetch roasts" }, { status: 500 });
  }
}
