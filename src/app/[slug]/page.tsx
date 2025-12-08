export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

import { prisma } from "@/lib/prisma";

export default async function WikiPage(props: { params: { slug: string } }) {
  const { slug } = await props.params;
  if (!slug) {
    return (
      <div>
        <h1>Erreur</h1>
        <p>Le paramètre <strong>slug</strong> est manquant.</p>
      </div>
    );
  }

  const page = await prisma.page.findUnique({
    where: { id: slug },
  });

  if (!page) {
    return (
      <div>
        <h1>Page inexistante</h1>
        <p>
          Cette page n’existe pas encore sur <strong>Wikifunia</strong>.  
          Vous devez passer par la page d’accueil pour en générer une nouvelle.
        </p>
      </div>
    );
  }

  return (
    <article className="wiki-article">
      {/* Le contenu HTML généré par l’IA contient les sections, titres, infobox, etc. */}
      <div dangerouslySetInnerHTML={{ __html: page.content }} />
    </article>
  );
}
