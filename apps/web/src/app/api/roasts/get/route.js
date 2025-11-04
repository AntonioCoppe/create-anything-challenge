import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const roastId = searchParams.get("id");

    if (!roastId) {
      return Response.json({ error: "Roast ID required" }, { status: 400 });
    }

    const result = await sql`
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
      WHERE id = ${parseInt(roastId)}
      LIMIT 1
    `;

    if (result.length === 0) {
      return Response.json({ error: "Roast not found" }, { status: 404 });
    }

    const roast = result[0];

    // Increment views count
    await sql`
      UPDATE roasts 
      SET views_count = views_count + 1
      WHERE id = ${parseInt(roastId)}
    `;

    return Response.json(roast);
  } catch (error) {
    console.error("GET /api/roasts/get error:", error);
    return Response.json({ error: "Failed to fetch roast" }, { status: 500 });
  }
}
