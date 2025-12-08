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
        router.push(`/wiki/${data.slug}`);
      } else {
        alert("Erreur lors de la génération de la page.");
      }
    } catch (error) {
      console.error("Erreur API:", error);
      alert("Impossible de générer la page pour le moment.");
    }
  };

  return (
    <main>
      <h2 className="text-2xl font-serif font-bold mb-4 border-b border-gray-300 pb-2">
        Wikifunia
      </h2>
      <p className="mb-6">
        Crée une page Wikipédia humoristique sur n’importe quel sujet !
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block font-semibold mb-1">
            Nom du sujet
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex : John Smith"
            className="w-full border border-gray-400 px-2 py-1"
          />
        </div>

        <div>
          <label htmlFor="type" className="block font-semibold mb-1">
            Type de sujet
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-gray-400 px-2 py-1"
          >
            <option value="person">Personne</option>
            <option value="animal">Animal</option>
            <option value="place">Lieu</option>
            <option value="event">Événement</option>
            <option value="object">Objet</option>
          </select>
        </div>

        <div>
          <label htmlFor="style" className="block font-semibold mb-1">
            Style d’humour
          </label>
          <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full border border-gray-400 px-2 py-1"
          >
            <option value="absurd">Absurde</option>
            <option value="satirical">Satirique</option>
            <option value="poetic">Poétique</option>
            <option value="dark">Humour noir</option>
          </select>
        </div>

        <button
          type="submit"
          className="border border-gray-400 bg-gray-100 px-4 py-1 hover:bg-gray-200"
        >
          Générer la page
        </button>
      </form>
    </main>
  );
}
