import React, { useState, useEffect } from "react";

export default function Kereses({ cimLista }) {
  const [szuro, setSzuro] = useState("");
  const [szurtCimek, setSzurtCimek] = useState(cimLista);

  useEffect(() => {
    const ujLista = cimLista.filter((cim) =>
      cim.toLowerCase().includes(szuro.toLowerCase())
    );
    setSzurtCimek(ujLista);
  }, [szuro, cimLista]);

  return (
    <div className="max-w-md mx-auto">
      <input
        type="text"
        placeholder="Keresés..."
        value={szuro}
        onChange={(e) => setSzuro(e.target.value)}
        className="border rounded p-2 w-full mb-4"
      />

      <ul className="list-disc pl-5">
        {szurtCimek.map((cim, index) => (
          <li key={index}>{cim}</li>
        ))}
      </ul>
    </div>
  );
}