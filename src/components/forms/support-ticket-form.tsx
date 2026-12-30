"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { siteConfig } from "@/lib/site-config";
import { api } from "@/lib/api";

type TicketField = "name" | "phone" | "email" | "issue" | "details" | "consent";

type TicketErrors = Partial<Record<TicketField, string>>;

type TicketSuccess = {
  reference: string;
  summary: string;
};

export function SupportTicketForm() {
  const [errors, setErrors] = useState<TicketErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<TicketSuccess | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const reference = String(data.get("reference") ?? "").trim();
    const issue = String(data.get("issue") ?? "").trim();
    const priority = String(data.get("priority") ?? "Normal");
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
      nextErrors.consent =
        "Please confirm consent so we can work on your ticket.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.warning("Please complete the highlighted required fields.");
      const firstInvalidName = Object.keys(nextErrors)[0];
      if (firstInvalidName) {
        const firstInvalidField = form.elements.namedItem(firstInvalidName);
        if (firstInvalidField instanceof HTMLElement) firstInvalidField.focus();
      }
      return;
    }

    const payload = {
      name,
      phone,
      email: email || undefined,
      shipmentReference: reference || undefined,
      issue,
      priority,
      details,
      consent: true,
    };

    setSubmitting(true);
    api
      .submitTicket(payload)
      .then((res) => {
        const summary = [
          `Ticket ${res.reference}`,
          `Name: ${name}`,
          `Mobile: ${phone}`,
          ...(email ? [`Email: ${email}`] : []),
          ...(reference ? [`AWB / Ref: ${reference}`] : []),
          `Issue: ${issue}`,
          `Priority: ${priority}`,
          `Details: ${details}`,
        ].join("\n");
        setSuccess({ reference: res.reference, summary });
        toast.success(`Ticket raised! Reference: ${res.reference}`);
      })
      .catch((e) => {
        const msg =
          e instanceof Error ? e.message : "Could not raise your ticket.";
        setSubmitError(msg);
        toast.error(msg);
      })
      .finally(() => setSubmitting(false));
  }

  return (
    <form
      className="form-card"
      id="ticketForm"
      noValidate
      onSubmit={handleSubmit}
    >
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

      {submitError && (
        <p className="err" role="alert" style={{ marginTop: "10px" }}>
          {submitError}
        </p>
      )}

      <button
        className="btn btn-primary"
        style={{ marginTop: "18px", width: "100%" }}
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Raising ticket…" : "Raise ticket"}
      </button>

      {success && (
        <div
          aria-live="polite"
          className="form-card"
          style={{ marginTop: "18px" }}
        >
          <p className="eyebrow">Ticket received</p>
          <h3>Reference {success.reference}</h3>
          <p className="small muted">
            The export desk will follow up. Keep this reference for any
            additions.
          </p>
          <div className="btn-row" style={{ display: "flex", gap: "0.5rem" }}>
            {siteConfig.whatsappNumber && (
              <a
                className="btn btn-ghost"
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(success.summary)}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp the desk
              </a>
            )}
            <a
              className="btn btn-ghost"
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                `Ticket ${success.reference}`,
              )}&body=${encodeURIComponent(success.summary)}`}
            >
              Email a copy
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
