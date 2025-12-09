"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState("person");
  const [style, setStyle] = useState("absurd");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, style }),
      });

      const data = await res.json();
      if (res.ok && data.slug) {
        router.push(`/${data.slug}`);
      } else {
        alert("Erreur lors de la génération de la page.");
      }
    } catch (error) {
      console.error("Erreur API:", error);
      alert("Impossible de générer la page pour le moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="globalWrapper" className="wiki-body">
      
        
      

      <main className="wiki-content">
        <h1 className="firstHeading">Créer un article humoristique</h1>

        <p>
          Bienvenue sur <strong>Wikifunia</strong>, l’encyclopédie parodique permettant
          de générer automatiquement des articles absurdes, poétiques ou satiriques.
        </p>

        {loading && (
          <div style={{ marginTop: "1rem", padding: "1rem", border: "1px solid #a2a9b1", background: "#f8f9fa" }}>
            <p><strong>Génération en cours...</strong></p>
            <div
              style={{
                marginTop: "0.6rem",
                width: "32px",
                height: "32px",
                border: "4px solid #a2a9b1",
                borderTopColor: "#36c",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            ></div>
          </div>
        )}

        <style>
          {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
        </style>

        <h2>Informations nécessaires</h2>

        <form
          onSubmit={handleSubmit}
          style={{
            opacity: loading ? 0.5 : 1,
            pointerEvents: loading ? "none" : "auto",
            border: "1px solid #a2a9b1",
            padding: "1rem",
            background: "#f8f9fa",
          }}
        >
          <p>
            <label htmlFor="name"><strong>Nom du sujet :</strong></label><br />
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex : John Smith"
              style={{
                marginTop: "0.3rem",
                border: "1px solid #a2a9b1",
                padding: "0.3rem",
                width: "100%",
              }}
            />
          </p>

          <p>
            <label htmlFor="type"><strong>Type de sujet :</strong></label><br />
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={{
                marginTop: "0.3rem",
                border: "1px solid #a2a9b1",
                padding: "0.3rem",
                width: "100%",
              }}
            >
              <option value="person">Personne</option>
              <option value="animal">Animal</option>
              <option value="place">Lieu</option>
              <option value="event">Événement</option>
              <option value="object">Objet</option>
            </select>
          </p>

          <p>
            <label htmlFor="style"><strong>Style d’humour :</strong></label><br />
            <select
              id="style"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              style={{
                marginTop: "0.3rem",
                border: "1px solid #a2a9b1",
                padding: "0.3rem",
                width: "100%",
              }}
            >
              <option value="absurd">Absurde</option>
              <option value="satirical">Satirique</option>
              <option value="poetic">Poétique</option>
              <option value="dark">Humour noir</option>
            </select>
          </p>

          <p style={{ marginTop: "1rem" }}>
            <button
              type="submit"
              style={{
                border: "1px solid #a2a9b1",
                background: "#f8f9fa",
                padding: "0.4rem 1rem",
                cursor: "pointer",
              }}
            >
              Générer la page
            </button>
          </p>
        </form>

        <footer className="wiki-footer">
          Wikifunia — Projet parodique inspiré de Wikipedia.
        </footer>
      </main>
    </div>
  );
}
