import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

// Simulated in-memory database (to be replaced by Prisma)
const pages: Record<string, any> = {};

export async function POST(req: Request) {
  try {
    const { name, type, style } = await req.json();

    if (!name || !type || !style) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    // Generate a unique slug (not derived from user input)
    const slug = randomUUID();

    // Generate content using Vercel AI Gateway (OpenAI)
    const prompt = `
      Écris une page Wikipédia humoristique sur ${name}.
      Type : ${type}.
      Style d’humour : ${style}.
      Le ton doit être absurde, drôle et crédible.
    `;

    const { streamText } = await import("ai");
    const { openai } = await import("@ai-sdk/openai");

    const { text } = await streamText({
      model: openai("gpt-4o-mini"),
      prompt,
    });

    // Save in memory (to be replaced by Prisma)
    pages[slug] = {
      id: slug,
      name,
      type,
      style,
      content: text,
      createdAt: new Date(),
    };

    return NextResponse.json({ slug });
  } catch (error) {
    console.error("Error generating page:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
