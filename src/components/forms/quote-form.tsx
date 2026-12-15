"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type QuoteResult = {
  chargeableWeight: number;
  actualWeight: number;
  volumetricWeight: number;
  route: string;
  destination: string;
  summary: string;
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
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [invalidFields, setInvalidFields] = useState<string[]>([]);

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    const summary = [
      "Quote request from m5clogs.com",
      `Mode: ${mode}`,
      `Destination: ${destination}`,
      `Weight: ${actualWeight.toFixed(2)} kg`,
      ...(volumetricWeight > 0
        ? [`Volumetric weight: ${volumetricWeight.toFixed(2)} kg`]
        : []),
      `Product: ${String(formData.get("product"))}`,
      `Monthly volume: ${String(formData.get("volume"))}`,
      `Mobile: ${String(formData.get("phone"))}`,
    ].join("\n");

    setResult({
      actualWeight,
      volumetricWeight,
      chargeableWeight,
      route,
      destination,
      summary,
    });
  }

  return (
    <form
      className="form-card"
      id="quote-request-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 className="form-title">Shipment details</h2>
      <div className="form-grid">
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
          <p className="help-text">Optional, but needed for volumetric weight.</p>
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
          <label htmlFor="quote-volume">Monthly volume</label>
          <select id="quote-volume" name="volume">
            <option>Just this shipment</option>
            <option>Under 100 parcels</option>
            <option>100–500 parcels</option>
            <option>500+ parcels</option>
            <option>Regular freight (tonnes / containers)</option>
          </select>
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
      <button className="button button-primary form-submit" type="submit">
        Show my price range
      </button>
      {result && (
        <div aria-live="polite" className="quote-result" role="status">
          <p className="eyebrow">Indicative price range</p>
          <h3>Your quote is being prepared</h3>
          <p className="help-text">
            This lane is priced by the desk for each shipment.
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
          <p className="help-text">
            Excludes GST and destination duties. Final price confirmed by the
            export desk after checking contents and dimensions.
          </p>
          <div className="button-row quote-result-actions">
            {siteConfig.whatsappNumber && (
              <a
                className="button button-primary"
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(result.summary)}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Send to the desk on WhatsApp
              </a>
            )}
            <a
              className="button button-outline"
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(result.summary)}`}
            >
              Email instead
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
