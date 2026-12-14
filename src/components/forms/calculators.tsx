"use client";

import { useState } from "react";

const units = ["INR", "USD", "EUR", "GBP", "AED", "AUD", "CAD", "SGD", "JPY", "KRW", "SAR", "CNY", "CHF", "NZD", "HKD"];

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
    <div className="calculator-grid">
      <div className="form-card">
        <h3>Weight</h3>
        <div className="conversion-row">
          <NumberField id="metric-kg" label="Kilograms" onChange={(value) => { setKg(value); setPair(value, setLb, 2.20462262); }} value={kg} />
          <span aria-hidden="true" className="conversion-equals">=</span>
          <NumberField id="metric-lb" label="Pounds" onChange={(value) => { setLb(value); setPair(value, setKg, 1 / 2.20462262); }} value={lb} />
        </div>
      </div>
      <div className="form-card">
        <h3>Length</h3>
        <div className="conversion-row">
          <NumberField id="metric-cm" label="Centimetres" onChange={(value) => { setCm(value); setPair(value, setInch, 1 / 2.54); }} value={cm} />
          <span aria-hidden="true" className="conversion-equals">=</span>
          <NumberField id="metric-inch" label="Inches" onChange={(value) => { setInch(value); setPair(value, setCm, 2.54); }} value={inch} />
        </div>
      </div>
      <div className="form-card">
        <h3>Volume</h3>
        <div className="conversion-row">
          <NumberField id="metric-cbm" label="CBM" onChange={(value) => { setCbm(value); setPair(value, setCft, 35.3146667); }} value={cbm} />
          <span aria-hidden="true" className="conversion-equals">=</span>
          <NumberField id="metric-cft" label="Cubic feet" onChange={(value) => { setCft(value); setPair(value, setCbm, 1 / 35.3146667); }} value={cft} />
        </div>
      </div>
      <div className="form-card">
        <h3>Volumetric weight</h3>
        <p>Length × width × height in cm ÷ 5,000.</p>
        <div className="dimensions-grid">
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
              placeholder={dimension[0].toUpperCase()}
              type="number"
              value={dimensions[dimension]}
            />
          ))}
        </div>
        <p aria-live="polite" className="conversion-output">
          {volumetricWeight === null
            ? "Enter a box size to see its volumetric weight."
            : `${volumetricWeight.toFixed(2)} kg`}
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
  const result =
    Number(amount) >= 0 && Number(rate) > 0
      ? (Number(amount) * Number(rate)).toLocaleString("en-IN", {
          maximumFractionDigits: 2,
        })
      : null;

  return (
    <div className="form-card currency-card">
      <div className="form-grid">
        <div className="field">
          <label htmlFor="currency-amount">Amount</label>
          <input
            id="currency-amount"
            min="0"
            onChange={(event) => setAmount(event.target.value)}
            step="any"
            type="number"
            value={amount}
          />
        </div>
        <div className="field">
          <label htmlFor="currency-from">From</label>
          <select id="currency-from" onChange={(event) => setFrom(event.target.value)} value={from}>
            {units.map((unit) => <option key={unit}>{unit}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="currency-to">To</label>
          <select id="currency-to" onChange={(event) => setTo(event.target.value)} value={to}>
            {units.map((unit) => <option key={unit}>{unit}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="currency-rate">Rate (1 {from} = ? {to})</label>
          <input
            id="currency-rate"
            min="0"
            onChange={(event) => setRate(event.target.value)}
            placeholder="Enter your exchange rate"
            step="any"
            type="number"
            value={rate}
          />
        </div>
      </div>
      <p aria-live="polite" className="conversion-output" role="status">
        {result === null
          ? "Enter a positive exchange rate to calculate."
          : `${Number(amount).toLocaleString("en-IN")} ${from} = ${result} ${to}`}
      </p>
      <p className="help-text">
        Verify the exchange rate with your bank or payment provider before use.
      </p>
    </div>
  );
}
