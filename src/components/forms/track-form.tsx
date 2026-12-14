"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site-config";

export function TrackForm() {
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const references = reference
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!references.length) {
      setMessage("Enter an AWB, container or M5C reference number.");
      return;
    }

    const invalid = references.filter((item) => !/^[A-Za-z0-9-]{6,20}$/.test(item));
    if (invalid.length) {
      setMessage(
        `Check ${invalid.join(", ")}: references must be 6 to 20 letters, numbers or hyphens.`,
      );
      return;
    }

    setMessage(`Opening tracking for ${references.join(", ")}…`);
    window.open(
      `${siteConfig.trackingUrl}${encodeURIComponent(references.join(","))}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="track-form" onSubmit={handleSubmit}>
      <label htmlFor="tracking-reference">Tracking number</label>
      <div className="track-form-row">
        <input
          autoComplete="off"
          id="tracking-reference"
          onChange={(event) => setReference(event.target.value)}
          placeholder="e.g. M5C123456, MSCU1234567"
          value={reference}
        />
        <button className="button button-primary" type="submit">
          Track
        </button>
      </div>
      <p aria-live="polite" className="form-message">
        {message}
      </p>
    </form>
  );
}
