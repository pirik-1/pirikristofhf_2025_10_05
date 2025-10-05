import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Nyitolap from "./pages/Nyitolap";
import KonyvKereses from "./pages/KonyvKereses";
import FilmKereses from "./pages/FilmKereses";
import "./global.css";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="bg-blue-600 text-white p-4 flex gap-4">
          <Link to="/" className="hover:underline">Nyitólap</Link>
          <Link to="/konyvek" className="hover:underline">Könyv kereső</Link>
          <Link to="/filmek" className="hover:underline">Film kereső</Link>
        </nav>

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Nyitolap />} />
            <Route path="/konyvek" element={<KonyvKereses />} />
            <Route path="/filmek" element={<FilmKereses />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
