"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { siteConfig } from "@/lib/site-config";
import { api } from "@/lib/api";

type SeaField =
  | "name"
  | "phone"
  | "email"
  | "shipperCity"
  | "destinationPort"
  | "volume"
  | "commodity"
  | "pickupDate"
  | "consent";

type SeaErrors = Partial<Record<SeaField, string>>;

type SeaSuccess = {
  reference: string;
  summary: string;
};

const containerOptions = [
  ["lcl", "LCL (shared container)"],
  ["20ft", "FCL 20 ft"],
  ["40ft", "FCL 40 ft"],
  ["40hc", "FCL 40 ft HC"],
  ["unsure", "Not sure — advise me"],
] as const;

const incoterms = ["EXW", "FOB", "CIF", "DDP", "DAP", "Not sure"] as const;

export function SeaFreightForm() {
  const [errors, setErrors] = useState<SeaErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<SeaSuccess | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const shipperCity = String(data.get("shipperCity") ?? "").trim();
    const destinationPort = String(data.get("destinationPort") ?? "").trim();
    const volume = String(data.get("volume") ?? "").trim();
    const commodity = String(data.get("commodity") ?? "").trim();
    const pickupDate = String(data.get("pickupDate") ?? "").trim();
    const emailField = form.elements.namedItem("email");
    const emailIsValid =
      emailField instanceof HTMLInputElement && emailField.checkValidity();

    const nextErrors: SeaErrors = {};
    if (!name) nextErrors.name = "Enter your name.";
    if (!/^\+?[0-9 ]{10,15}$/.test(phone))
      nextErrors.phone = "Enter a 10-digit mobile number.";
    if (email && !emailIsValid) nextErrors.email = "Enter a valid email.";
    if (!shipperCity) nextErrors.shipperCity = "Enter the pickup city.";
    if (!destinationPort)
      nextErrors.destinationPort = "Enter the destination port or country.";
    if (!volume) nextErrors.volume = "Enter an approximate volume in CBM.";
    if (!commodity) nextErrors.commodity = "Tell us what you're shipping.";
    if (data.get("consent") !== "on")
      nextErrors.consent =
        "Please confirm consent so we can send you sea freight rates.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      const el = form.elements.namedItem(first);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    const payload = {
      name,
      phone,
      email: email || undefined,
      shipperCity,
      destinationPort,
      containerType: String(data.get("containerType") ?? "unsure"),
      volume,
      commodity,
      grossWeightKg: data.get("grossWeight") || undefined,
      incoterm: String(data.get("incoterm") ?? "Not sure"),
      pickupDate: pickupDate || undefined,
      notes: String(data.get("notes") ?? "") || undefined,
      consent: true,
    };

    setSubmitting(true);
    api
      .submitSeaFreight(payload)
      .then((res) => {
        const summary = [
          `Sea freight enquiry ${res.reference}`,
          `Name: ${name}`,
          `Mobile: ${phone}`,
          ...(email ? [`Email: ${email}`] : []),
          `Pickup city: ${shipperCity}`,
          `Destination: ${destinationPort}`,
          `Container: ${payload.containerType}`,
          `Volume: ${volume} CBM`,
          `Commodity: ${commodity}`,
          `Incoterm: ${payload.incoterm}`,
        ].join("\n");
        setSuccess({ reference: res.reference, summary });
        toast.success(
          `Sea freight enquiry submitted! Reference: ${res.reference}`,
        );
      })
      .catch((e) => {
        const msg =
          e instanceof Error
            ? e.message
            : "Could not submit your sea freight enquiry.";
        setSubmitError(msg);
        toast.error(msg);
      })
      .finally(() => setSubmitting(false));
  }

  return (
    <form
      className="form-card"
      id="seaFreightForm"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 style={{ fontSize: "1.4rem" }}>Sea freight enquiry</h2>
      <p className="small muted" style={{ marginBottom: "1rem" }}>
        Tell us what you&apos;re moving and we&apos;ll send FCL and LCL options
        side by side.
      </p>

      <div className="fgrid">
        <div className={`field${errors.name ? " invalid" : ""}`}>
          <label htmlFor="sf-name">Your name</label>
          <input autoComplete="name" id="sf-name" name="name" required />
          <p className="err">{errors.name ?? "Enter your name."}</p>
        </div>
        <div className={`field${errors.phone ? " invalid" : ""}`}>
          <label htmlFor="sf-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="sf-phone"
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
          <label htmlFor="sf-email">Email</label>
          <input autoComplete="email" id="sf-email" name="email" type="email" />
          <p className="err">{errors.email ?? "Enter a valid email."}</p>
        </div>
        <div className={`field${errors.shipperCity ? " invalid" : ""}`}>
          <label htmlFor="sf-shipper">Pickup city</label>
          <input
            id="sf-shipper"
            name="shipperCity"
            placeholder="e.g. Delhi, Jaipur, Surat"
            required
          />
          <p className="err">
            {errors.shipperCity ?? "Enter the pickup city."}
          </p>
        </div>
        <div className={`field${errors.destinationPort ? " invalid" : ""}`}>
          <label htmlFor="sf-dest">Destination port / country</label>
          <input
            id="sf-dest"
            name="destinationPort"
            placeholder="e.g. Jebel Ali, Rotterdam, US East Coast"
            required
          />
          <p className="err">
            {errors.destinationPort ?? "Enter the destination port or country."}
          </p>
        </div>
        <div className="field">
          <label htmlFor="sf-container">Container type</label>
          <select id="sf-container" name="containerType" defaultValue="lcl">
            {containerOptions.map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className={`field${errors.volume ? " invalid" : ""}`}>
          <label htmlFor="sf-volume">Approximate volume (CBM)</label>
          <input
            id="sf-volume"
            inputMode="decimal"
            min="0.1"
            name="volume"
            placeholder="e.g. 4 or 28"
            required
            step="0.1"
            type="number"
          />
          <p className="err">{errors.volume ?? "Enter a volume in CBM."}</p>
        </div>
        <div className="field">
          <label htmlFor="sf-weight">Gross weight (kg)</label>
          <input
            id="sf-weight"
            inputMode="decimal"
            min="0"
            name="grossWeight"
            placeholder="Optional"
            step="0.1"
            type="number"
          />
        </div>
        <div className={`field${errors.commodity ? " invalid" : ""}`}>
          <label htmlFor="sf-commodity">Commodity</label>
          <input
            id="sf-commodity"
            name="commodity"
            placeholder="e.g. cotton textiles, furniture, machinery"
            required
          />
          <p className="err">{errors.commodity ?? "Tell us what's inside."}</p>
        </div>
        <div className="field">
          <label htmlFor="sf-incoterm">Incoterm</label>
          <select id="sf-incoterm" name="incoterm" defaultValue="Not sure">
            {incoterms.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sf-date">Ready to ship by</label>
          <input id="sf-date" name="pickupDate" type="date" />
        </div>
        <div className="field full">
          <label htmlFor="sf-notes">Anything else?</label>
          <textarea
            id="sf-notes"
            name="notes"
            placeholder="Stackable, fragile, brand labels, deadline, FBA delivery…"
            rows={3}
          />
        </div>
        <div className={`field full${errors.consent ? " invalid" : ""}`}>
          <label className="check">
            <input name="consent" required type="checkbox" />
            <span>
              I agree that M5C may use these details to prepare my sea freight
              quote and contact me, as described in the{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
          <p className="err">
            {errors.consent ??
              "Please confirm consent so we can send you sea freight rates."}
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
        {submitting ? "Submitting…" : "Request sea freight rates"}
      </button>

      {success && (
        <div
          aria-live="polite"
          className="form-card"
          style={{ marginTop: "18px" }}
        >
          <p className="eyebrow">Enquiry received</p>
          <h3>Reference {success.reference}</h3>
          <p className="small muted">
            The freight desk will confirm FCL and LCL options for your lane.
          </p>
          <div className="btn-row" style={{ display: "flex", gap: "0.5rem" }}>
            {siteConfig.whatsappNumber && (
              <a
                className="btn btn-ghost"
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(success.summary)}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp the freight desk
              </a>
            )}
            <a
              className="btn btn-ghost"
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                `Sea freight enquiry ${success.reference}`,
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
