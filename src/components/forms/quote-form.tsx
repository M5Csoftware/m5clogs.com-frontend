"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { siteConfig } from "@/lib/site-config";
import { api } from "@/lib/api";

type BusinessType = "business" | "sole-proprietor";

type QuoteResult = {
  chargeableWeight: number;
  actualWeight: number;
  volumetricWeight: number;
  route: string;
  destination: string;
  summary: string;
  reference: string;
};

const destinations = [
  ["us", "United States"],
  ["uk", "United Kingdom"],
  ["eu", "European Union"],
  ["ae", "United Arab Emirates"],
  ["ca", "Canada"],
  ["au", "Australia"],
  ["sg", "Singapore / Far East"],
  ["row", "Other country"],
] as const;

export function QuoteForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [businessType, setBusinessType] = useState<BusinessType | "">("");
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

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

  function chooseBusinessType(type: BusinessType) {
    setBusinessType(type);
    setStep(2);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const form = event.currentTarget;
    const requiredFields = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[required]"),
    );
    const invalidControls = requiredFields.filter((control) => {
      const valid =
        control instanceof HTMLInputElement && control.type === "checkbox"
          ? control.checked
          : control.checkValidity() && control.value.trim().length > 0;
      return !valid;
    });

    setInvalidFields(invalidControls.map((control) => control.name));
    if (invalidControls.length > 0) {
      invalidControls[0].focus();
      return;
    }

    const formData = new FormData(form);
    const actualWeight = Number(formData.get("weight"));
    const length = Number(formData.get("l"));
    const width = Number(formData.get("w"));
    const height = Number(formData.get("h"));
    const volumetricWeight =
      length > 0 && width > 0 && height > 0
        ? (length * width * height) / 5000
        : 0;
    const chargeableWeight = Math.max(actualWeight, volumetricWeight);
    const destination =
      destinations.find(
        ([code]) => code === String(formData.get("destination")),
      )?.[1] ?? "Other country";
    const mode = String(formData.get("mode"));
    const route =
      mode === "air"
        ? "Air cargo via IGI Delhi"
        : mode === "sea"
          ? chargeableWeight > 10000
            ? "FCL sea freight"
            : "LCL sea freight (shared container)"
          : "Compare postal and express options";

    const payload = {
      kind: "quote-request",
      businessType,
      name: String(formData.get("name")),
      businessName: String(formData.get("businessName") || ""),
      phone: String(formData.get("phone")),
      email: String(formData.get("email") || ""),
      gstNumber: String(formData.get("gstNumber") || ""),
      mode,
      destinationCode: String(formData.get("destination")),
      destination,
      weight: actualWeight,
      length,
      width,
      height,
      volumetricWeight,
      chargeableWeight,
      product: String(formData.get("product")),
      quantity: String(formData.get("quantity") || ""),
      monthlyVolume: String(formData.get("volume")),
      pickupCity: String(formData.get("pickupCity") || ""),
      notes: String(formData.get("notes") || ""),
      consent: true,
    };

    const summary = [
      "Quote request from m5clogs.com",
      `Business type: ${businessType}`,
      `Name: ${payload.name}`,
      ...(payload.businessName ? [`Business: ${payload.businessName}`] : []),
      ...(payload.gstNumber ? [`GST: ${payload.gstNumber}`] : []),
      `Mode: ${mode}`,
      `Destination: ${destination}`,
      `Weight: ${actualWeight.toFixed(2)} kg`,
      ...(volumetricWeight > 0
        ? [`Volumetric weight: ${volumetricWeight.toFixed(2)} kg`]
        : []),
      `Product: ${payload.product}`,
      `Monthly volume: ${payload.monthlyVolume}`,
      `Mobile: ${payload.phone}`,
    ].join("\n");

    setSubmitting(true);
    api
      .submitQuote(payload)
      .then((res) => {
        toast.success(`Quote request submitted! Reference: ${res.reference}`);
        setResult({
          actualWeight,
          volumetricWeight,
          chargeableWeight,
          route,
          destination,
          summary,
          reference: res.reference,
        });
      })
      .catch((e) => {
        const msg =
          e instanceof Error
            ? e.message
            : "Could not submit your quote request.";
        setSubmitError(msg);
        toast.error(msg);
      })
      .finally(() => setSubmitting(false));
  }

  // ---------- Step 1: business type ----------
  if (step === 1) {
    return (
      <form
        className="form-card"
        id="quote-request-form"
        onSubmit={(e) => e.preventDefault()}
      >
        <h2 className="form-title">Who are you shipping as?</h2>
        <p className="help-text">
          This helps us apply the right GST treatment and slab rates.
        </p>
        <div className="button-row" style={{ marginTop: "1.25rem" }}>
          <button
            className="button button-primary"
            type="button"
            onClick={() => chooseBusinessType("business")}
          >
            I&apos;m a business owner
          </button>
          <button
            className="button button-outline"
            type="button"
            onClick={() => chooseBusinessType("sole-proprietor")}
          >
            I&apos;m a sole proprietor
          </button>
        </div>
        <p className="small muted" style={{ marginTop: "1rem" }}>
          Not sure? Choose sole proprietor — the export desk can update it
          later.
        </p>
      </form>
    );
  }

  // ---------- Step 2: details ----------
  return (
    <form
      className="form-card"
      id="quote-request-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="quote-step-head">
        <h2 className="form-title">Shipment details</h2>
        <button
          className="button button-outline"
          type="button"
          onClick={() => {
            setStep(1);
            setResult(null);
            setSubmitError("");
          }}
        >
          Back
        </button>
      </div>
      <p className="help-text" style={{ marginBottom: "0.75rem" }}>
        Shipping as:{" "}
        <strong>
          {businessType === "business" ? "Business owner" : "Sole proprietor"}
        </strong>
      </p>

      <div className="form-grid">
        <div className={fieldClass("name")}>
          <label htmlFor="quote-name">Full name</label>
          <input
            id="quote-name"
            name="name"
            autoComplete="name"
            required
            onChange={() => clearFieldError("name")}
          />
          <p className="field-error">Enter your name.</p>
        </div>

        <div className="field">
          <label htmlFor="quote-business">
            {businessType === "business" ? "Business name" : "Trade name"}
          </label>
          <input
            id="quote-business"
            name="businessName"
            autoComplete="organization"
          />
        </div>

        <div className={fieldClass("phone")}>
          <label htmlFor="quote-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="quote-phone"
            inputMode="tel"
            name="phone"
            pattern="\+?[0-9 ]{10,15}"
            required
            onChange={() => clearFieldError("phone")}
          />
          <p className="field-error">Enter a 10-digit mobile number.</p>
        </div>

        <div className="field">
          <label htmlFor="quote-email">Email (optional)</label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
          />
        </div>

        <div className="field">
          <label htmlFor="quote-gst">GST number (optional)</label>
          <input
            id="quote-gst"
            name="gstNumber"
            placeholder="15-digit GSTIN"
            pattern="[0-9A-Z]{15}"
            maxLength={15}
          />
          <p className="help-text">
            Needed for input-credit invoices on bulk shipments.
          </p>
        </div>

        <div className="field">
          <label htmlFor="quote-pickup">Pickup city</label>
          <input
            id="quote-pickup"
            name="pickupCity"
            placeholder="e.g. Jaipur"
          />
        </div>

        <div className={fieldClass("mode")}>
          <label htmlFor="quote-mode">What are you shipping?</label>
          <select
            id="quote-mode"
            name="mode"
            onChange={() => clearFieldError("mode")}
            required
          >
            <option value="parcel">E-commerce parcel</option>
            <option value="air">Air cargo, 45 kg+</option>
            <option value="sea">Sea freight</option>
          </select>
        </div>

        <div className={fieldClass("destination")}>
          <label htmlFor="quote-destination">Destination</label>
          <select
            defaultValue=""
            id="quote-destination"
            name="destination"
            onChange={() => clearFieldError("destination")}
            required
          >
            <option value="" disabled>
              Choose a country
            </option>
            {destinations.map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>
          <p className="field-error">Choose a destination.</p>
        </div>

        <div className={fieldClass("weight")}>
          <label htmlFor="quote-weight">Actual weight (kg)</label>
          <input
            id="quote-weight"
            min="0.05"
            name="weight"
            required
            step="0.01"
            type="number"
            inputMode="decimal"
            onChange={() => clearFieldError("weight")}
          />
          <p className="field-error">Enter a weight above 0.05 kg.</p>
        </div>

        <fieldset className="field">
          <legend>Box size (cm)</legend>
          <div className="dimensions-grid">
            <input
              aria-label="Length in centimetres"
              inputMode="decimal"
              min="1"
              name="l"
              placeholder="L"
              type="number"
            />
            <input
              aria-label="Width in centimetres"
              inputMode="decimal"
              min="1"
              name="w"
              placeholder="W"
              type="number"
            />
            <input
              aria-label="Height in centimetres"
              inputMode="decimal"
              min="1"
              name="h"
              placeholder="H"
              type="number"
            />
          </div>
          <p className="help-text">
            Optional, but needed for volumetric weight.
          </p>
        </fieldset>

        <div className={fieldClass("product", true)}>
          <label htmlFor="quote-product">Product</label>
          <input
            id="quote-product"
            name="product"
            placeholder="e.g. cotton kurtas, silver rings"
            required
            onChange={() => clearFieldError("product")}
          />
          <p className="field-error">Tell us what&apos;s inside.</p>
        </div>

        <div className="field">
          <label htmlFor="quote-quantity">Quantity</label>
          <input
            id="quote-quantity"
            name="quantity"
            placeholder="e.g. 40 pcs"
          />
        </div>

        <div className="field">
          <label htmlFor="quote-volume">Monthly volume</label>
          <select id="quote-volume" name="volume">
            <option>Just this shipment</option>
            <option>Under 100 parcels</option>
            <option>100–500 parcels</option>
            <option>500+ parcels</option>
            <option>Regular freight (tonnes / containers)</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="quote-notes">Anything else?</label>
          <textarea
            id="quote-notes"
            name="notes"
            rows={3}
            placeholder="Fragile, battery, brand labels, deadline…"
          />
        </div>

        <div className={fieldClass("consent", true)}>
          <label className="check-field">
            <input
              name="consent"
              onChange={() => clearFieldError("consent")}
              required
              type="checkbox"
            />
            <span>
              I agree that M5C may use these details to prepare my quote and
              contact me, as described in the{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
          <p className="field-error">
            Please confirm consent so we can send your quote.
          </p>
        </div>
      </div>

      {submitError && (
        <p className="field-error" role="alert">
          {submitError}
        </p>
      )}

      <button
        className="button button-primary form-submit"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Submitting…" : "Request my rate"}
      </button>

      {result && (
        <div aria-live="polite" className="quote-result" role="status">
          <p className="eyebrow">Request received</p>
          <h3>Reference {result.reference}</h3>
          <p className="help-text">
            A salesperson will verify these details and contact you with slab /
            bulk rates the same working day.
          </p>
          <dl>
            <div>
              <dt>Destination</dt>
              <dd>{result.destination}</dd>
            </div>
            <div>
              <dt>Actual weight</dt>
              <dd>{result.actualWeight.toFixed(2)} kg</dd>
            </div>
            {result.volumetricWeight > 0 && (
              <div>
                <dt>Volumetric weight</dt>
                <dd>{result.volumetricWeight.toFixed(2)} kg</dd>
              </div>
            )}
            <div>
              <dt>Chargeable weight</dt>
              <dd>{result.chargeableWeight.toFixed(2)} kg</dd>
            </div>
            <div>
              <dt>Suggested route</dt>
              <dd>{result.route}</dd>
            </div>
          </dl>
          <div className="button-row quote-result-actions">
            {siteConfig.whatsappNumber && (
              <a
                className="button button-primary"
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(result.summary)}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Follow up on WhatsApp
              </a>
            )}
            <a
              className="button button-outline"
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                `Quote request ${result.reference}`,
              )}&body=${encodeURIComponent(result.summary)}`}
            >
              Email instead
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
