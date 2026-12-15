"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type TicketField =
  | "name"
  | "phone"
  | "email"
  | "issue"
  | "details"
  | "consent";

type TicketErrors = Partial<Record<TicketField, string>>;

export function SupportTicketForm() {
  const [errors, setErrors] = useState<TicketErrors>({});
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const issue = String(data.get("issue") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    const emailField = form.elements.namedItem("email");
    const emailIsValid =
      emailField instanceof HTMLInputElement && emailField.checkValidity();
    const nextErrors: TicketErrors = {};

    if (!name) nextErrors.name = "Enter your name.";
    if (!/^\+?[0-9 ]{10,15}$/.test(phone)) {
      nextErrors.phone = "Enter a 10-digit mobile number.";
    }
    if (email && !emailIsValid) nextErrors.email = "Enter a valid email.";
    if (!issue) nextErrors.issue = "Choose an issue type.";
    if (!details) nextErrors.details = "Tell us what happened.";
    if (data.get("consent") !== "on") {
      nextErrors.consent = "Please confirm consent so we can work on your ticket.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidName = Object.keys(nextErrors)[0];
      if (firstInvalidName) {
        const firstInvalidField = form.elements.namedItem(firstInvalidName);
        if (firstInvalidField instanceof HTMLElement) firstInvalidField.focus();
      }
      return;
    }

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
    <form className="form-card" id="ticketForm" noValidate onSubmit={handleSubmit}>
      <h2 style={{ fontSize: "1.4rem" }}>Ticket details</h2>
      <div className="fgrid">
        <div className={`field${errors.name ? " invalid" : ""}`}>
          <label htmlFor="tk-name">Your name</label>
          <input autoComplete="name" id="tk-name" name="name" required />
          <p className="err">{errors.name ?? "Enter your name."}</p>
        </div>
        <div className={`field${errors.phone ? " invalid" : ""}`}>
          <label htmlFor="tk-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="tk-phone"
            inputMode="tel"
            name="phone"
            pattern="\+?[0-9 ]{10,15}"
            required
          />
          <p className="err">
            {errors.phone ?? "Enter a 10-digit mobile number."}
          </p>
        </div>
        <div className={`field${errors.email ? " invalid" : ""}`}>
          <label htmlFor="tk-email">Email</label>
          <input autoComplete="email" id="tk-email" name="email" type="email" />
          <p className="err">{errors.email ?? "Enter a valid email."}</p>
        </div>
        <div className="field">
          <label htmlFor="tk-ref">AWB or M5C reference</label>
          <input id="tk-ref" name="reference" placeholder="If you have one" />
        </div>
        <div className={`field${errors.issue ? " invalid" : ""}`}>
          <label htmlFor="tk-type">What&apos;s the issue?</label>
          <select id="tk-type" name="issue" required>
            <option value="">Choose one</option>
            <option>Shipment delayed</option>
            <option>Customs hold</option>
            <option>Damaged or missing items</option>
            <option>Pickup not done</option>
            <option>Wrong weight or charges</option>
            <option>Invoice or payment</option>
            <option>KYC or documents</option>
            <option>Refund</option>
            <option>Something else</option>
          </select>
          <p className="err">{errors.issue ?? "Choose an issue type."}</p>
        </div>
        <div className="field">
          <label htmlFor="tk-pri">How urgent?</label>
          <select id="tk-pri" name="priority">
            <option>Normal</option>
            <option>Urgent: shipment at risk</option>
          </select>
        </div>
        <div className={`field full${errors.details ? " invalid" : ""}`}>
          <label htmlFor="tk-msg">Describe the problem</label>
          <textarea
            id="tk-msg"
            name="details"
            placeholder="What happened, and what would you like us to do?"
            required
          />
          <p className="err">{errors.details ?? "Tell us what happened."}</p>
        </div>
        <div className={`field full${errors.consent ? " invalid" : ""}`}>
          <label className="check">
            <input name="consent" required type="checkbox" />
            <span>
              I agree that M5C may use these details to resolve my ticket, as
              set out in the <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
          <p className="err">
            {errors.consent ??
              "Please confirm consent so we can work on your ticket."}
          </p>
        </div>
      </div>
      <button
        className="btn btn-primary"
        style={{ marginTop: "18px", width: "100%" }}
        type="submit"
      >
        Raise ticket
      </button>
      {message && (
        <p aria-live="polite" className="form-message">
          {message}
        </p>
      )}
    </form>
  );
}
