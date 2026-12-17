"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { api } from "@/lib/api";

type LeadFormProps = {
  kind: "contact" | "health-check";
};

export function LeadForm({ kind }: LeadFormProps) {
  const [message, setMessage] = useState("");
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [showToast, setShowToast] = useState(false);
  const isHealthCheck = kind === "health-check";

  useEffect(() => {
    if (!showToast) return;

    const timeout = window.setTimeout(() => setShowToast(false), 4000);
    return () => window.clearTimeout(timeout);
  }, [showToast]);

  function fieldClass(name: string, full = false) {
    return [
      "field",
      full && "field-full",
      invalidFields.includes(name) && "invalid",
    ]
      .filter(Boolean)
      .join(" ");
  }

  function clearFieldError(name: string) {
    setInvalidFields((current) => current.filter((field) => field !== name));
  }

  // Fallback: WhatsApp or mailto (unchanged behavior)
  function fallbackSend(details: string, subject: string) {
    if (!isHealthCheck && siteConfig.whatsappNumber) {
      setMessage("Opening WhatsApp so you can send this to the export desk.");
      window.open(
        `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(details)}`,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }
    setMessage(
      "Your email app will open with your request. The enquiry is sent only after you send the email.",
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    // --- Validation (unchanged) ---
    if (!isHealthCheck) {
      const requiredFields = Array.from(
        form.querySelectorAll<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >("[required]"),
      );
      const invalidControls = requiredFields.filter((control) => {
        const valid =
          control instanceof HTMLInputElement && control.type === "checkbox"
            ? control.checked
            : control.checkValidity() && control.value.trim().length > 0;
        return !valid;
      });
      const email = form.querySelector<HTMLInputElement>('input[type="email"]');
      if (email?.value && !email.checkValidity()) {
        invalidControls.push(email);
      }

      setInvalidFields(invalidControls.map((control) => control.name));
      if (invalidControls.length > 0) {
        invalidControls[0].focus();
        return;
      }
    }

    // --- Collect form data (unchanged logic) ---
    const data = new FormData(form);
    const details = [
      `${isHealthCheck ? "Export health check" : "Website enquiry"} from m5clogs.com`,
      ...Array.from(data.entries())
        .filter(([key, value]) => key !== "consent" && value)
        .map(([key, value]) => `${key}: ${value}`),
    ].join("\n");
    const subject = isHealthCheck
      ? "Export health check request"
      : "Website enquiry";

    // --- NEW: try the backend first ---
    setMessage("Sending your message…");

    const payload = {
      kind,
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      email: String(data.get("email") ?? "").trim() || undefined,
      topic: String(data.get("topic") ?? "").trim() || undefined,
      product: String(data.get("product") ?? "").trim() || undefined,
      message: String(data.get("message") ?? "").trim() || undefined,
      consent: Boolean(data.get("consent")),
    };

    try {
      await api.submitContact(payload);
      form.reset();
      setShowToast(true);
      setMessage(
        isHealthCheck
          ? "Thanks — your health check request is in. We'll be in touch shortly."
          : "Thanks — your message is in. We'll reply during working hours.",
      );
      return; // success: do NOT open WhatsApp/mailto
    } catch (err) {
      // Backend failed or unreachable → keep the existing fallback behavior
      console.warn("Contact API failed, falling back:", err);
      fallbackSend(details, subject);
    }
  }

  return (
    <>
      {showToast && (
        <div aria-live="polite" className="lead-form-toast" role="status">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>Form submitted successfully</strong>
            <p>Thank you. Our team will contact you shortly.</p>
          </div>
        </div>
      )}
      <form
        className="form-card"
        noValidate={!isHealthCheck}
        onSubmit={handleSubmit}
      >
      <h3>{isHealthCheck ? "Book my health check" : "Send a message"}</h3>
      <div className="form-grid">
        <div className={fieldClass("name")}>
          <label htmlFor="lead-name">Your name</label>
          <input
            autoComplete="name"
            id="lead-name"
            name="name"
            onChange={() => clearFieldError("name")}
            required
          />
          {!isHealthCheck && <p className="field-error">Enter your name.</p>}
        </div>
        <div className={fieldClass("phone")}>
          <label htmlFor="lead-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="lead-phone"
            inputMode="tel"
            name="phone"
            onChange={() => clearFieldError("phone")}
            pattern="\+?[0-9 ]{10,15}"
            required
          />
          {!isHealthCheck && (
            <p className="field-error">Enter a 10-digit mobile number.</p>
          )}
        </div>
        {isHealthCheck ? (
          <div className={fieldClass("product", true)}>
            <label htmlFor="lead-product">What do you export?</label>
            <input
              id="lead-product"
              name="product"
              onChange={() => clearFieldError("product")}
              placeholder="e.g. silver jewellery to the USA"
              required
            />
          </div>
        ) : (
          <>
            <div className={fieldClass("email", true)}>
              <label htmlFor="lead-email">Email</label>
              <input
                autoComplete="email"
                id="lead-email"
                name="email"
                onChange={() => clearFieldError("email")}
                type="email"
              />
              <p className="field-error">Enter a valid email.</p>
            </div>
            <div className={fieldClass("topic", true)}>
              <label htmlFor="lead-topic">Topic</label>
              <select id="lead-topic" name="topic">
                <option>A new shipment</option>
                <option>Customs or documents</option>
                <option>A shipment in transit</option>
                <option>Partnership or vendor enquiry</option>
                <option>Something else</option>
              </select>
            </div>
            <div className={fieldClass("message", true)}>
              <label htmlFor="lead-message">Message</label>
              <textarea
                id="lead-message"
                name="message"
                onChange={() => clearFieldError("message")}
                required
                rows={4}
              />
              <p className="field-error">Write a short message.</p>
            </div>
          </>
        )}
        <div className={fieldClass("consent", true)}>
          <label className="check-field">
            <input
              name="consent"
              onChange={() => clearFieldError("consent")}
              required
              type="checkbox"
            />
            <span>
              I agree that M5C may use these details to{" "}
              {isHealthCheck
                ? "respond to my request. See the "
                : "respond to my enquiry, as set out in the "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
          {!isHealthCheck && (
            <p className="field-error">
              Please confirm consent so we can reply.
            </p>
          )}
        </div>
      </div>
      <button className="button button-primary form-submit" type="submit">
        {isHealthCheck ? "Book my free health check" : "Send message"}
      </button>
      <p aria-live="polite" className="form-message">
        {message}
      </p>
      </form>
    </>
  );
}
