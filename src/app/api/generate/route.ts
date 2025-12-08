export const runtime = "nodejs"
export const dynamic = "force-dynamic"

import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";

// ---------------------------
// 1. Définition du schéma JSON du tool
// ---------------------------

const WikiPageSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  intro: z.string(),
  toc: z.array(z.string()),
  sections: z.array(
    z.object({
      heading: z.string(),
      content: z.string(),
    })
  ),
  references: z.array(z.string()).optional().default([]),
});

// ---------------------------
// 2. Fonction utilitaire : JSON → HTML Wikipedia-like
// ---------------------------

function renderWikiHTML(data: z.infer<typeof WikiPageSchema>): string {
  const { title, subtitle, intro, toc, sections, references } = data;

  let html = "";

  html += `<h1>${title}</h1>`;
  if (subtitle) html += `<p><em>${subtitle}</em></p>`;

  html += `<p>${intro}</p>`;

  // Table des matières
  if (toc.length > 0) {
    html += `<h2>Table des matières</h2><ul>`;
    toc.forEach((item) => {
      html += `<li>${item}</li>`;
    });
    html += `</ul>`;
  }

  // Sections principales
  sections.forEach((section) => {
    html += `<h2>${section.heading}</h2>`;
    html += `<p>${section.content}</p>`;
  });

  // Références
  if (references.length > 0) {
    html += `<h2>Références</h2><ol>`;
    references.forEach((ref) => {
      html += `<li>${ref}</li>`;
    });
    html += `</ol>`;
  }

  return html;
}

// ---------------------------
// 3. Route POST → génération + sauvegarde + slug
// ---------------------------

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, type, style } = body;

    if (!name || !type || !style) {
      return NextResponse.json(
        { error: "Missing parameters" },
        { status: 400 }
      );
    }

    // Slug aléatoire unique
    const slug = randomUUID();

    // Prompt système
    const systemPrompt = `
Tu es un générateur de pages Wikipedia humoristiques.
Tu dois produire un contenu structuré mais absurde, crédible, drôle.
Format strict : utilise uniquement les champs fournis par la fonction.
Tu dois remplir strictement tous les champs du schéma, y compris 'references' (liste de chaînes).
`;

    // ---------------------------
    // 4. Appel LLM avec function calling
    // ---------------------------

    const result = await generateObject({
      model: openai("gpt-4o-mini"),
      system: systemPrompt,
      prompt: `
Génère une page Wikipedia humoristique pour :
- Nom : ${name}
- Type : ${type}
- Style d'humour : ${style}

Respecte absolument la structure imposée par le tool.
`,
      schema: WikiPageSchema,
    });

    const wikiJson = result.object;
    console.log("LLM JSON OUTPUT:", JSON.stringify(wikiJson, null, 2));

    // ---------------------------
    // 5. Transformation JSON → HTML
    // ---------------------------

    const htmlContent = renderWikiHTML(wikiJson);

    // ---------------------------
    // 6. Sauvegarde en base Prisma
    // ---------------------------

    await prisma.page.create({
      data: {
        id: slug,
        slug,
        name,
        type,
        style,
        content: htmlContent,
      },
    });

    // ---------------------------
    // 7. Réponse finale
    // ---------------------------

    return NextResponse.json({ slug });
  } catch (error) {
    console.error("Error in /api/generate:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
