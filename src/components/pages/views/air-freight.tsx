import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";

export function AirFreightView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap ph-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › Services › Air freight
            </nav>
            <h1>Air freight from Delhi, booked and cleared by one desk</h1>
            <p className="lead">
              For manufacturers and wholesalers moving 45 kg to multiple tonnes.
              Pickup, export documents, customs and airline booking in one
              quote, with a named freight executive until proof of delivery.
            </p>
            <div className="btn-row" style={{ marginTop: "24px" }}>
              <Link href="/get-a-quote" className="btn btn-primary">
                Get air freight rates
              </Link>
              <a {...waProps} className="btn btn-onnavy">
                {siteConfig.whatsappNumber
                  ? "WhatsApp the freight desk"
                  : "Email the freight desk"}
              </a>
            </div>
          </div>
          <div aria-hidden="true">
            <svg viewBox="0 0 320 240">
              <path
                d="M10 200 Q 160 20 310 110"
                fill="none"
                stroke="#E92147"
                strokeWidth="2.5"
                strokeDasharray="3 8"
                strokeLinecap="round"
              />
              <g transform="translate(140 60) rotate(-14)">
                <path
                  d="M0 20 L100 14 Q116 14 116 22 Q116 30 100 30 L0 26 Z"
                  fill="#fff"
                />
                <path d="M48 18 L70 -18 L82 -18 L72 18 Z" fill="#FFFFFF" />
                <path d="M48 28 L70 64 L82 64 L72 28 Z" fill="#FFFFFF" />
                <path d="M2 20 L-10 2 L4 2 L16 20 Z" fill="#FFFFFF" />
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Where air exports go wrong</h2>
          </div>
          <div className="pains">
            <div data-reveal>
              <h3>Rate swings</h3>
              <p>
                Spot air rates move week to week, so you can&apos;t quote your
                buyer with confidence.
              </p>
            </div>
            <div data-reveal>
              <h3>Missed cut-offs</h3>
              <p>
                A document error at the airport means your cargo misses the
                flight and the delivery window.
              </p>
            </div>
            <div data-reveal>
              <h3>Too many hands</h3>
              <p>
                Transporter, CHA and airline agent each blame the other when
                something slips.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <div>
            <h2>What&apos;s included</h2>
            <ul className="ticks">
              <li>Pickup from your factory or warehouse in Delhi NCR</li>
              <li>
                Shipping bill, commercial invoice and packing list prepared and
                checked
              </li>
              <li>Export customs clearance at IGI Airport cargo terminal</li>
              <li>
                Airline booking on direct and transit routes to your destination
              </li>
              <li>
                Door delivery and import clearance at destination on request
              </li>
              <li>
                Dangerous goods and temperature-controlled handling, subject to
                approval
              </li>
            </ul>
          </div>
          <div className="form-card" data-reveal>
            <h3>Rates for regular shippers</h3>
            <p>
              Share your expected monthly volume and destination to discuss
              available rate options for regular shipments.
            </p>
            <Link href="/get-a-quote" className="btn btn-primary">
              Request rate options
            </Link>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <h2>Flying cargo this month?</h2>
          <p>
            Share your weight, dimensions and destination to receive a quote
            with available routing and rate options.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-light">
              Get air freight rates
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
