import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are a professional dating profile strategist specializing in optimizing male dating profiles for higher match rates. Write bios that are confident but not arrogant, specific instead of generic, emotionally engaging, and subtly high value. Avoid cringe, clichés, and try-hard energy. Keep language natural and modern. Optimize for attraction psychology and curiosity.

You always return valid JSON in the exact format requested. No markdown, no extra commentary outside the JSON.`;

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured. Add it to your .env.local file." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { name, age, city, height, job, hobbies, personality, lookingFor, currentBio, appType, tone } = body;

    const userContext = `
Name: ${name || "Not provided"}
Age: ${age}
City: ${city}
Height: ${height}
Job: ${job}
Hobbies: ${hobbies}
Personality traits: ${personality}
Looking for: ${lookingFor}
Current bio: ${currentBio || "None provided"}
Dating app: ${appType}
Desired tone: ${tone}
    `.trim();

    const isHinge = appType === "Hinge";

    const prompt = `Given this person's profile information, generate an optimized dating profile package.

USER PROFILE:
${userContext}

Return ONLY a valid JSON object with this exact structure (no markdown, no backticks):
{
  "bios": {
    "short": "A punchy 1-2 sentence bio (under 100 chars)",
    "medium": "A 2-3 sentence bio (150-250 chars) with personality and intrigue",
    "bold": "A confident, memorable bio (200-300 chars) that takes a creative angle"
  },
  "openers": [
    "Opener 1 - tailored for ${appType}, ${tone} tone",
    "Opener 2",
    "Opener 3",
    "Opener 4",
    "Opener 5"
  ],
  "hingePrompts": ${isHinge ? `[
    { "prompt": "A popular Hinge prompt question", "answer": "A witty, ${tone} answer that fits the profile" },
    { "prompt": "Another popular Hinge prompt question", "answer": "A great answer" },
    { "prompt": "A third Hinge prompt question", "answer": "A great answer" }
  ]` : "[]"},
  "tips": [
    "Actionable profile tip 1",
    "Actionable profile tip 2",
    "Actionable profile tip 3",
    "Actionable profile tip 4",
    "Actionable profile tip 5"
  ]
}

Rules:
- Bios should feel HUMAN, not AI-generated
- Openers should be specific, not generic "hey" messages
- ${isHinge ? "Use real Hinge prompt options like 'I'll know it's time to delete this app when...' or 'My simple pleasures...' or 'A life goal of mine...'" : "Openers should work as first messages"}
- Tips should be specific to this person's profile, not generic advice
- Maintain the ${tone} tone throughout
- Do not use quotes as the outer wrapper in any field that contains quotes (escape them properly)`;

    const message = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type from AI");
    }

    // Parse and validate JSON
    let result;
    try {
      // Strip any accidental markdown code fences
      const cleaned = content.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      result = JSON.parse(cleaned);
    } catch {
      throw new Error("Failed to parse AI response as JSON");
    }

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "An unexpected error occurred";
    console.error("ProfileMax API error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
