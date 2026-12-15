"use client";

import { useState } from "react";

export function VolumetricCheck() {
  const [l, setL] = useState("");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const ready = +l > 0 && +w > 0 && +h > 0;
  const kg = ready ? (+l * +w * +h) / 5000 : 0;

  return (
    <div className="form-card volumetric-check">
      <h3>Volumetric weight check</h3>
      <div className="dimensions-grid">
        <input
          className="dim-input"
          aria-label="Length in cm"
          type="number"
          min="1"
          placeholder="L cm"
          inputMode="decimal"
          value={l}
          onChange={(e) => setL(e.target.value)}
        />
        <input
          className="dim-input"
          aria-label="Width in cm"
          type="number"
          min="1"
          placeholder="W cm"
          inputMode="decimal"
          value={w}
          onChange={(e) => setW(e.target.value)}
        />
        <input
          className="dim-input"
          aria-label="Height in cm"
          type="number"
          min="1"
          placeholder="H cm"
          inputMode="decimal"
          value={h}
          onChange={(e) => setH(e.target.value)}
        />
      </div>
      <p className="data" aria-live="polite">
        {ready
          ? `Volumetric weight: ${kg.toFixed(2)} kg`
          : "Enter a box size to see its volumetric weight."}
      </p>
    </div>
  );
}