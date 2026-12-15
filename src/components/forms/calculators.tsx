"use client";

import { useEffect, useState } from "react";

const units = [
  "INR",
  "USD",
  "EUR",
  "GBP",
  "AED",
  "AUD",
  "CAD",
  "SGD",
  "JPY",
  "KRW",
  "SAR",
  "CNY",
  "CHF",
  "NZD",
  "HKD",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function NumberField({
  id,
  label,
  onChange,
  value,
}: {
  id: string;
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        min="0"
        onChange={(event) => onChange(event.target.value)}
        step="any"
        type="number"
        value={value}
      />
    </div>
  );
}

export function MetricCalculator() {
  const [kg, setKg] = useState("");
  const [lb, setLb] = useState("");
  const [cm, setCm] = useState("");
  const [inch, setInch] = useState("");
  const [cbm, setCbm] = useState("");
  const [cft, setCft] = useState("");
  const [dimensions, setDimensions] = useState({ length: "", width: "", height: "" });

  function setPair(
    value: string,
    toValue: (value: string) => void,
    factor: number,
  ) {
    const number = Number(value);
    toValue(value === "" || !Number.isFinite(number) ? "" : (number * factor).toFixed(3));
  }

  const dimValues = Object.values(dimensions).map(Number);
  const volumetricWeight =
    dimValues.every((value) => value > 0)
      ? (dimValues[0] * dimValues[1] * dimValues[2]) / 5000
      : null;

  return (
    <div className="tool">
      <div className="form-card">
        <h3>Weight</h3>
        <div className="conv-row">
          <NumberField
            id="metric-kg"
            label="Kilograms"
            onChange={(value) => {
              setKg(value);
              setPair(value, setLb, 2.20462262);
            }}
            value={kg}
          />
          <span aria-hidden="true" className="eq">
            =
          </span>
          <NumberField
            id="metric-lb"
            label="Pounds"
            onChange={(value) => {
              setLb(value);
              setPair(value, setKg, 1 / 2.20462262);
            }}
            value={lb}
          />
        </div>
      </div>
      <div className="form-card">
        <h3>Length</h3>
        <div className="conv-row">
          <NumberField
            id="metric-cm"
            label="Centimetres"
            onChange={(value) => {
              setCm(value);
              setPair(value, setInch, 1 / 2.54);
            }}
            value={cm}
          />
          <span aria-hidden="true" className="eq">
            =
          </span>
          <NumberField
            id="metric-inch"
            label="Inches"
            onChange={(value) => {
              setInch(value);
              setPair(value, setCm, 2.54);
            }}
            value={inch}
          />
        </div>
      </div>
      <div className="form-card">
        <h3>Volume</h3>
        <div className="conv-row">
          <NumberField
            id="metric-cbm"
            label="CBM"
            onChange={(value) => {
              setCbm(value);
              setPair(value, setCft, 35.3146667);
            }}
            value={cbm}
          />
          <span aria-hidden="true" className="eq">
            =
          </span>
          <NumberField
            id="metric-cft"
            label="Cubic feet"
            onChange={(value) => {
              setCft(value);
              setPair(value, setCbm, 1 / 35.3146667);
            }}
            value={cft}
          />
        </div>
      </div>
      <div className="form-card">
        <h3>Volumetric weight</h3>
        <div className="dims">
          {(["length", "width", "height"] as const).map((dimension) => (
            <input
              aria-label={`${dimension} in centimetres`}
              key={dimension}
              min="0"
              onChange={(event) =>
                setDimensions((current) => ({
                  ...current,
                  [dimension]: event.target.value,
                }))
              }
              placeholder={`${dimension[0].toUpperCase()} cm`}
              step="any"
              type="number"
              value={dimensions[dimension]}
            />
          ))}
        </div>
        <p aria-live="polite" className="big-out data">
          {volumetricWeight === null
            ? "–"
            : `${volumetricWeight.toFixed(2)} kg`}
        </p>
        <p className="small muted" style={{ margin: "6px 0 0" }}>
          L × W × H in cm ÷ 5,000 (express and postal). You pay the higher of
          actual and volumetric weight.
        </p>
      </div>
    </div>
  );
}

export function CurrencyCalculator() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rate, setRate] = useState("");
  const [marketRates, setMarketRates] = useState<Record<string, number> | null>(
    null,
  );
  const [rateSource, setRateSource] = useState("Loading today's market rate…");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMarketRates() {
      try {
        const response = await fetch(
          "https://open.er-api.com/v6/latest/INR",
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(`Exchange-rate service returned ${response.status}`);
        }

        const payload: unknown = await response.json();
        if (!isRecord(payload) || payload.result !== "success") {
          throw new Error("Exchange-rate response was invalid");
        }

        const rawRates = payload.rates;
        const updatedAt = payload.time_last_update_unix;
        if (
          !isRecord(rawRates) ||
          typeof updatedAt !== "number" ||
          !Number.isFinite(updatedAt)
        ) {
          throw new Error("Exchange-rate response was incomplete");
        }

        const rates: Record<string, number> = {};
        for (const unit of units) {
          const value = rawRates[unit];
          if (
            typeof value !== "number" ||
            !Number.isFinite(value) ||
            value <= 0
          ) {
            throw new Error(`Exchange rate for ${unit} was unavailable`);
          }
          rates[unit] = value;
        }

        if (!controller.signal.aborted) {
          setMarketRates(rates);
          setRateSource(
            `Market rate, updated ${new Date(updatedAt * 1000).toLocaleDateString("en-IN")}. You can type your own.`,
          );
        }
      } catch {
        if (!controller.signal.aborted) {
          setRateSource("Couldn't load today's rate. Type a rate to convert.");
        }
      }
    }

    void loadMarketRates();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!marketRates) return;

    const fromRate = marketRates[from];
    const toRate = marketRates[to];
    if (!fromRate || !toRate) return;

    const marketRate = toRate / fromRate;
    setRate(marketRate.toFixed(marketRate < 1 ? 6 : 4));
  }, [from, marketRates, to]);

  const amountValue = Number(amount);
  const rateValue = Number(rate);
  const formattedAmount = amountValue.toLocaleString("en-IN");
  const formattedResult = (amountValue * rateValue).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
  const hasValidCalculation =
    amount.trim() !== "" &&
    Number.isFinite(amountValue) &&
    Number.isFinite(rateValue) &&
    amountValue >= 0 &&
    rateValue > 0;
  const result = hasValidCalculation
    ? `${formattedAmount} ${from} = ${formattedResult} ${to}`
    : "–";

  return (
    <div className="form-card">
      <div className="fgrid">
        <div className="field">
          <label htmlFor="cc-amt">Amount</label>
          <input
            id="cc-amt"
            min="0"
            onChange={(event) => setAmount(event.target.value)}
            step="any"
            type="number"
            value={amount}
          />
        </div>
        <div className="field">
          <label htmlFor="cc-from">From</label>
          <select
            id="cc-from"
            onChange={(event) => setFrom(event.target.value)}
            value={from}
          >
            {units.map((unit) => (
              <option key={unit}>{unit}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cc-to">To</label>
          <select
            id="cc-to"
            onChange={(event) => setTo(event.target.value)}
            value={to}
          >
            {units.map((unit) => (
              <option key={unit}>{unit}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cc-rate">Rate (1 {from} = ? {to})</label>
          <input
            id="cc-rate"
            min="0"
            onChange={(event) => setRate(event.target.value)}
            step="any"
            type="number"
            value={rate}
          />
          <p aria-live="polite" className="help" role="status">
            {rateSource}
          </p>
        </div>
      </div>
      <p aria-live="polite" className="big-out data">
        {result}
      </p>
      <button
        className="btn btn-ghost"
        onClick={() => {
          setFrom(to);
          setTo(from);
        }}
        style={{ marginTop: "14px" }}
        type="button"
      >
        Swap currencies
      </button>
    </div>
  );
}
