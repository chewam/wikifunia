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

export default async function WikiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    return (
      <main className="max-w-3xl mx-auto bg-white border border-gray-300 p-6 mt-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Page inexistante</h1>
        <p>
          Cette page n’existe pas encore sur <strong>Wikifunia</strong>.  
          Vous devez passer par la page d’accueil pour en générer une nouvelle.
        </p>
      </main>
    );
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
