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

    const slug = name.trim().toLowerCase().replace(/\s+/g, "-");

    // If page already exists, return it
    if (pages[slug]) {
      return NextResponse.json({ slug });
    }

    // Simulate AI generation (to be replaced by OpenAI/Claude call)
    const content = `
      <h1>${name}</h1>
      <p><strong>Type :</strong> ${type}</p>
      <p><strong>Style :</strong> ${style}</p>
      <p>${name} est connu pour avoir accompli des exploits incroyables, selon les archives de Wikifunia.</p>
    `;

    // Save in memory
    pages[slug] = {
      id: randomUUID(),
      name,
      type,
      style,
      content,
      createdAt: new Date(),
    };

    return NextResponse.json({ slug });
  } catch (error) {
    console.error("Error generating page:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
