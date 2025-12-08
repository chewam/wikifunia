import { notFound } from "next/navigation";

type PageProps = {
  params: { slug: string };
};

async function getPage(slug: string) {
  // Temporary in-memory data (to be replaced by DB fetch)
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/generate-cache/${slug}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function WikiPage({ params }: PageProps) {
  const page = await getPage(params.slug);

  if (!page) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto bg-white border border-gray-300 p-6 mt-8">
      <article
        className="prose prose-neutral"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </main>
  );
}
