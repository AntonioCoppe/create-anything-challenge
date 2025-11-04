import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      page_url,
      screenshot_url,
      page_content,
      roast_text,
      fixes,
      is_public,
      anonymized_name,
    } = body;

    if (!roast_text || !fixes) {
      return Response.json(
        { error: "Roast and fixes are required" },
        { status: 400 },
      );
    }

    const userId = session.user.id;

    // Create the roast
    const result = await sql`
      INSERT INTO roasts (
        user_id,
        page_url,
        screenshot_url,
        page_content,
        roast_text,
        fixes,
        is_public,
        anonymized_name
      ) VALUES (
        ${userId},
        ${page_url || null},
        ${screenshot_url || null},
        ${page_content || null},
        ${roast_text},
        ${fixes},
        ${is_public || false},
        ${anonymized_name || null}
      )
      RETURNING id, user_id, page_url, screenshot_url, roast_text, fixes, is_public, created_at
    `;

    const roast = result[0];

    // Update monthly_roasts_used
    await sql`
      UPDATE auth_users 
      SET monthly_roasts_used = monthly_roasts_used + 1
      WHERE id = ${userId}
    `;

    return Response.json(roast, { status: 201 });
  } catch (error) {
    console.error("POST /api/roasts/create error:", error);
    return Response.json({ error: "Failed to create roast" }, { status: 500 });
  }
}
