import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const result = await sql`
      SELECT 
        id,
        name,
        email,
        subscription_tier,
        monthly_roasts_used,
        monthly_reset_date,
        stripe_customer_id
      FROM auth_users
      WHERE id = ${userId}
      LIMIT 1
    `;

    if (result.length === 0) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const user = result[0];

    // Check if monthly reset date has passed
    const now = new Date();
    const resetDate = user.monthly_reset_date
      ? new Date(user.monthly_reset_date)
      : new Date(user.created_at);

    if (
      resetDate.getMonth() !== now.getMonth() ||
      resetDate.getFullYear() !== now.getFullYear()
    ) {
      // Reset monthly roasts
      await sql`
        UPDATE auth_users 
        SET monthly_roasts_used = 0, monthly_reset_date = NOW()
        WHERE id = ${userId}
      `;
      user.monthly_roasts_used = 0;
      user.monthly_reset_date = new Date().toISOString();
    }

    return Response.json(user);
  } catch (error) {
    console.error("GET /api/user/profile error:", error);
    return Response.json(
      { error: "Failed to fetch user profile" },
      { status: 500 },
    );
  }
}
