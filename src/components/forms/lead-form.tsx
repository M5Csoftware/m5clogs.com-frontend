"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type LeadFormProps = {
  kind: "contact" | "health-check";
};

export function LeadForm({ kind }: LeadFormProps) {
  const [message, setMessage] = useState("");
  const isHealthCheck = kind === "health-check";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const details = Array.from(data.entries())
      .filter(([key]) => key !== "consent")
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
    const subject = isHealthCheck ? "Export health check request" : "Website enquiry";

    setMessage(
      "Your email app will open with your request. The enquiry is sent only after you send the email.",
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{isHealthCheck ? "Book my health check" : "Send a message"}</h3>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="lead-name">Your name</label>
          <input autoComplete="name" id="lead-name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="lead-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="lead-phone"
            inputMode="tel"
            name="phone"
            pattern="\+?[0-9 ]{10,15}"
            required
          />
        </div>
        {isHealthCheck ? (
          <div className="field field-full">
            <label htmlFor="lead-product">What do you export?</label>
            <input
              id="lead-product"
              name="product"
              placeholder="e.g. silver jewellery to the USA"
              required
            />
          </div>
        ) : (
          <>
            <div className="field field-full">
              <label htmlFor="lead-email">Email</label>
              <input
                autoComplete="email"
                id="lead-email"
                name="email"
                type="email"
              />
            </div>
            <div className="field field-full">
              <label htmlFor="lead-topic">Topic</label>
              <select id="lead-topic" name="topic">
                <option>A new shipment</option>
                <option>Customs or documents</option>
                <option>A shipment in transit</option>
                <option>Partnership or vendor enquiry</option>
                <option>Something else</option>
              </select>
            </div>
            <div className="field field-full">
              <label htmlFor="lead-message">Message</label>
              <textarea id="lead-message" name="message" required rows={4} />
            </div>
          </>
        )}
        <div className="field field-full">
          <label className="check-field">
            <input name="consent" required type="checkbox" />
            <span>
              I agree that M5C may use these details to respond to my request.
              See the <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
        </div>
      </div>
      <button className="button button-primary form-submit" type="submit">
        {isHealthCheck ? "Book my free health check" : "Prepare my message"}
      </button>
      <p aria-live="polite" className="form-message">
        {message}
      </p>
    </form>
  );
}
