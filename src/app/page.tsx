"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState("person");
  const [style, setStyle] = useState("absurd");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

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
    }
  };

  return (
    <div>
      <h1>Wikifunia</h1>

      <p>
        Bienvenue sur <strong>Wikifunia</strong>, l’encyclopédie humoristique permettant
        de générer des articles absurdes, parodiques ou poétiques sur n’importe quel sujet.
      </p>

      <h2>Créer une nouvelle page</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="name"><strong>Nom du sujet :</strong></label><br/>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex : John Smith"
          />
        </p>

        <p>
          <label htmlFor="type"><strong>Type de sujet :</strong></label><br/>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="person">Personne</option>
            <option value="animal">Animal</option>
            <option value="place">Lieu</option>
            <option value="event">Événement</option>
            <option value="object">Objet</option>
          </select>
        </p>

        <p>
          <label htmlFor="style"><strong>Style d’humour :</strong></label><br/>
          <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
          >
            <option value="absurd">Absurde</option>
            <option value="satirical">Satirique</option>
            <option value="poetic">Poétique</option>
            <option value="dark">Humour noir</option>
          </select>
        </p>

        <p>
          <button type="submit">Générer la page</button>
        </p>
      </form>
    </div>
  );
}
