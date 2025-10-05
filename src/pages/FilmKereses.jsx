import React from "react";
import Kereses from "../components/Kereses";

export default function FilmKereses() {
  const filmek = ["Star Wars", "Matrix", "Star Trek", "Dune", "Inception"];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Film kereső</h2>
      <Kereses cimLista={filmek} />
    </div>
  );
}