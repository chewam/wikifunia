import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wikifunia",
  description: "Parodie de Wikipédia générant des pages humoristiques",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body suppressHydrationWarning className="wiki-body">
        {/* Layout strictement compatible Next.js */}
        <div id="globalWrapper">
          {/* SIDEBAR GAUCHE — STYLE WIKIPÉDIA */}
          <aside className="wiki-sidebar">
            <div className="sidebar-logo">
              <a href="/" className="wiki-logo-text">Wikifunia</a>
              <div className="wiki-tagline">L’encyclopédie des faits incroyables</div>
            </div>

            <nav className="sidebar-nav">
              <a href="/" className="sidebar-link">Accueil</a>
              <a href="#" className="sidebar-link">Portails thématiques</a>
              <a href="#" className="sidebar-link">Article au hasard</a>
              <a href="#" className="sidebar-link">Aide</a>
              <a href="#" className="sidebar-link">À propos</a>
            </nav>
          </aside>

          {/* CONTENU PRINCIPAL */}
          <main className="wiki-content">
            {children}
            <footer className="wiki-footer">
              © {new Date().getFullYear()} Wikifunia — Projet parodique inspiré de Wikipédia
            </footer>
          </main>
        </div>
      </body>
    </html>
  );
}
