"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LoaderWiki from "./LoaderWiki";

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
    <>
      <h1 className="firstHeading">Créer un article humoristique</h1>

      <p>
        Bienvenue sur <strong>Wikifunia</strong>, l’encyclopédie parodique permettant
        de générer automatiquement des articles absurdes, poétiques ou satiriques.
      </p>

      

      <h2>Informations nécessaires</h2>

      <form
        onSubmit={handleSubmit}
        className="form-wiki-box"
        style={{
          opacity: loading ? 0.5 : 1,
          pointerEvents: loading ? "none" : "auto",
        }}
      >
        <div className="wiki-form-group">
          <label htmlFor="name"><strong>Nom du sujet :</strong></label><br />
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex : John Smith"
            className="wiki-input"
          />
        </div>

        <div className="wiki-form-group">
          <label htmlFor="type"><strong>Type de sujet :</strong></label><br />
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="wiki-select"
          >
            <option value="person">Personne</option>
            <option value="animal">Animal</option>
            <option value="place">Lieu</option>
            <option value="event">Événement</option>
            <option value="object">Objet</option>
          </select>
        </div>

        <div className="wiki-form-group">
          <label htmlFor="style"><strong>Style d’humour :</strong></label><br />
          <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="wiki-select"
          >
            <option value="absurd">Absurde</option>
            <option value="satirical">Satirique</option>
            <option value="poetic">Poétique</option>
            <option value="dark">Humour noir</option>
          </select>
        </div>

        <div className="wiki-form-group">
          {loading ? (
            <LoaderWiki />
          ) : (
            <button type="submit" className="wiki-button">
              Générer la page
            </button>
          )}
        </div>
      </form>
    </>
  );
}
