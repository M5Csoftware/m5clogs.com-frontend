"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SupportTicketForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = Array.from(data.entries())
      .filter(([key]) => key !== "consent")
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
    setMessage(
      "Your email app will open with the ticket details. M5C receives the request only after you send the email.",
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Support request")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="ticket-name">Your name</label>
          <input autoComplete="name" id="ticket-name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="ticket-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="ticket-phone"
            inputMode="tel"
            name="phone"
            pattern="\+?[0-9 ]{10,15}"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="ticket-email">Email</label>
          <input id="ticket-email" name="email" type="email" />
        </div>
        <div className="field">
          <label htmlFor="ticket-reference">AWB or M5C reference</label>
          <input id="ticket-reference" name="reference" />
        </div>
        <div className="field">
          <label htmlFor="ticket-issue">Issue type</label>
          <select id="ticket-issue" name="issue" required>
            <option>Delay or tracking</option>
            <option>Damage or shortage</option>
            <option>Customs hold</option>
            <option>Billing</option>
            <option>Pickup</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="ticket-priority">Priority</label>
          <select id="ticket-priority" name="priority">
            <option>Normal</option>
            <option>Urgent: shipment at risk</option>
          </select>
        </div>
        <div className="field field-full">
          <label htmlFor="ticket-details">Describe the problem</label>
          <textarea
            id="ticket-details"
            name="details"
            placeholder="What happened, and what would you like us to do?"
            required
            rows={5}
          />
        </div>
        <div className="field field-full">
          <label className="check-field">
            <input name="consent" required type="checkbox" />
            <span>
              I agree that M5C may use these details to resolve my request. See
              the               <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
        </div>
      </div>
      <button className="button button-primary form-submit" type="submit">
        Prepare support email
      </button>
      <p aria-live="polite" className="form-message">
        {message}
      </p>
    </form>
  );
}
