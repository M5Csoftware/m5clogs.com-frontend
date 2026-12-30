"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "react-toastify";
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
      const msg = "Enter an AWB, container or M5C reference number.";
      setMessage(msg);
      toast.warning(msg);
      return;
    }

    const invalid = references.filter(
      (item) => !/^[A-Za-z0-9-]{6,20}$/.test(item),
    );
    if (invalid.length) {
      const msg = `Check ${invalid.join(", ")}: tracking numbers use 6 to 20 letters, digits or hyphens.`;
      setMessage(msg);
      toast.error(msg);
      return;
    }

    const msg = `Opening tracking for ${references.join(", ")}…`;
    setMessage(msg);
    toast.info(msg);
    window.open(
      `${siteConfig.trackingUrl}${encodeURIComponent(references.join(","))}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      className="track-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label htmlFor="tracking-reference">Tracking number</label>
      <div className="track-form-row">
        <input
          autoComplete="off"
          id="tracking-reference"
          name="ref"
          onChange={(event) => setReference(event.target.value)}
          placeholder="e.g. M5C123456, MSCU1234567"
          aria-describedby="tracking-message"
          value={reference}
        />
        <button className="button button-primary" type="submit">
          Track
        </button>
      </div>
      <p aria-live="polite" className="form-message" id="tracking-message">
        {message}
      </p>
    </form>
  );
}
