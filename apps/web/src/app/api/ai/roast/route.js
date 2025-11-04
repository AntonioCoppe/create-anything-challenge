import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { page_url, screenshot_url, page_content } = body;

    if (!page_url && !screenshot_url && !page_content) {
      return Response.json(
        { error: "Page URL, screenshot, or content required" },
        { status: 400 },
      );
    }

    // Call ChatGPT API to generate roast
    const roastPrompt = `You are a snarky, witty VC who specializes in roasting SaaS landing pages. 
    
Please roast this landing page like you would at a demo day. Be funny but surgical - cut to the core issues. Keep it under 200 words. 
Focus on: Hero section clarity, CTA effectiveness, value proposition, design/copy clarity, and psychology of pricing if shown.

${page_content ? `Page Content:\n${page_content}` : `Analyze the landing page at: ${page_url}`}

Format your response as a single paragraph of witty, helpful roasting.`;

    const roastResponse = await fetch(
      "/integrations/chat-gpt/conversationgpt4",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: roastPrompt }],
        }),
      },
    );

    if (!roastResponse.ok) {
      console.error("ChatGPT API error:", roastResponse.status);
      return Response.json(
        { error: "Failed to generate roast" },
        { status: 500 },
      );
    }

    const roastData = await roastResponse.json();
    const roastText =
      roastData.choices?.[0]?.message?.content || "Roast generation failed";

    // Generate fix-it plan
    const fixesPrompt = `Based on this SaaS landing page roast, provide 3-4 data-backed, actionable improvements:

ROAST: ${roastText}

${page_content ? `Original Content: ${page_content}` : ""}

For each improvement:
1. Be specific (e.g., "Test CTA: 'Start Free' vs 'Roast-Proof Your Site'" not "Make CTA better")
2. Include conversion psychology (e.g., odd pricing converts 20% better)
3. Format as a numbered list

Format as a plain numbered list, no bullet points.`;

    const fixesResponse = await fetch(
      "/integrations/chat-gpt/conversationgpt4",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: fixesPrompt }],
        }),
      },
    );

    if (!fixesResponse.ok) {
      console.error("ChatGPT API error:", fixesResponse.status);
      return Response.json(
        { error: "Failed to generate fixes" },
        { status: 500 },
      );
    }

    const fixesData = await fixesResponse.json();
    const fixesText =
      fixesData.choices?.[0]?.message?.content || "Fix plan generation failed";

    return Response.json({
      roast_text: roastText,
      fixes: fixesText,
    });
  } catch (error) {
    console.error("POST /api/ai/roast error:", error);
    return Response.json(
      { error: "Failed to generate roast and fixes" },
      { status: 500 },
    );
  }
}
