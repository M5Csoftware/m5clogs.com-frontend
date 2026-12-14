"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type QuoteResult = {
  chargeableWeight: number;
  actualWeight: number;
  volumetricWeight: number;
  route: string;
  destination: string;
};

const destinations = [
  ["us", "United States"],
  ["uk", "United Kingdom"],
  ["eu", "European Union"],
  ["ae", "UAE"],
  ["ca", "Canada"],
  ["au", "Australia"],
  ["sg", "Singapore / Far East"],
  ["row", "Other country"],
] as const;

export function QuoteForm() {
  const [result, setResult] = useState<QuoteResult | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const actualWeight = Number(formData.get("weight"));
    const length = Number(formData.get("length"));
    const width = Number(formData.get("width"));
    const height = Number(formData.get("height"));
    const volumetricWeight =
      length > 0 && width > 0 && height > 0
        ? (length * width * height) / 5000
        : 0;
    const destination =
      destinations.find(([code]) => code === formData.get("destination"))?.[1] ??
      "Other country";
    const mode = formData.get("mode");

    setResult({
      actualWeight,
      volumetricWeight,
      chargeableWeight: Math.max(actualWeight, volumetricWeight),
      route:
        mode === "air"
          ? "Air cargo via IGI Delhi"
          : mode === "sea"
            ? actualWeight > 10000
              ? "FCL sea freight"
              : "LCL sea freight (shared container)"
            : "Compare postal and express options",
      destination,
    });
  }

  function prepareEmail() {
    if (!result) return;
    const form = document.getElementById("quote-request-form");
    if (!(form instanceof HTMLFormElement)) return;
    const data = new FormData(form);
    const body = [
      `Mode: ${data.get("mode")}`,
      `Destination: ${result.destination}`,
      `Actual weight: ${result.actualWeight.toFixed(2)} kg`,
      `Volumetric weight: ${result.volumetricWeight.toFixed(2)} kg`,
      `Chargeable weight: ${result.chargeableWeight.toFixed(2)} kg`,
      `Suggested route: ${result.route}`,
      `Product: ${data.get("product")}`,
      `Monthly volume: ${data.get("volume")}`,
      `Mobile: ${data.get("phone")}`,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className="form-card"
      id="quote-request-form"
      onSubmit={handleSubmit}
    >
      <div className="form-grid">
        <div className="field">
          <label htmlFor="quote-mode">Shipping mode</label>
          <select id="quote-mode" name="mode" required>
            <option value="parcel">Parcel (postal / express)</option>
            <option value="air">Air freight</option>
            <option value="sea">Sea freight</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="quote-destination">Destination</label>
          <select id="quote-destination" name="destination" required>
            {destinations.map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="quote-weight">Actual weight (kg)</label>
          <input
            id="quote-weight"
            min="0.05"
            name="weight"
            required
            step="0.01"
            type="number"
          />
        </div>
        <fieldset className="field">
          <legend>Box size (cm)</legend>
          <div className="dimensions-grid">
            <input aria-label="Length in centimetres" min="0" name="length" placeholder="L" type="number" />
            <input aria-label="Width in centimetres" min="0" name="width" placeholder="W" type="number" />
            <input aria-label="Height in centimetres" min="0" name="height" placeholder="H" type="number" />
          </div>
          <p className="help-text">Optional, but needed for volumetric weight.</p>
        </fieldset>
        <div className="field field-full">
          <label htmlFor="quote-product">Product</label>
          <input
            id="quote-product"
            name="product"
            placeholder="e.g. cotton kurtas, silver rings"
            required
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
        <div className="field">
          <label htmlFor="quote-phone">Mobile number</label>
          <input
            autoComplete="tel"
            id="quote-phone"
            inputMode="tel"
            name="phone"
            pattern="\+?[0-9 ]{10,15}"
            required
          />
        </div>
        <div className="field field-full">
          <label className="check-field">
            <input name="consent" required type="checkbox" />
            <span>
              I agree that M5C may use these details to prepare my quote and
              contact me, as described in the{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </span>
          </label>
        </div>
      </div>
      <button className="button button-primary form-submit" type="submit">
        Calculate chargeable weight
      </button>
      {result && (
        <div aria-live="polite" className="quote-result" role="status">
          <p className="eyebrow">Indicative route — not a live rate</p>
          <h3>{result.route}</h3>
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
          </dl>
          <p className="help-text">
            Rates are not configured in this frontend. Final price depends on
            shipment contents, dimensions and destination.
          </p>
          <button
            className="button button-outline"
            onClick={prepareEmail}
            type="button"
          >
            Request a confirmed quote by email
          </button>
        </div>
      )}
    </form>
  );
}
