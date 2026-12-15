import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { CurrencyCalculator } from "@/components/forms/calculators";

export function CurrencyCalculatorView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Features › Currency calculator
          </nav>
          <h1>Currency calculator</h1>
          <p className="lead">
            Convert invoice values between rupees and your buyer&apos;s
            currency.
          </p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <CurrencyCalculator />
          <div>
            <h2>Good to know</h2>
            <ul className="ticks">
              <li>Market rates are indicative and change through the day</li>
              <li>
                For customs valuation, the exchange rate notified by CBIC
                applies, not the market rate
              </li>
              <li>
                You can type your own rate, such as your bank&apos;s, in the
                rate box
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
