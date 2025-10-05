import React from "react";
import Kereses from "../components/Kereses";

export default function KonyvKereses() {
  const konyvek = [
    "A Gyűrűk Ura",
    "A hobbit",
    "Harry Potter és a Bölcsek Köve",
    "Dűne",
    "Az idő rövid története",
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Könyv kereső</h2>
      <Kereses cimLista={konyvek} />
    </div>
  );
}