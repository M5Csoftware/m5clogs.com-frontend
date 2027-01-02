import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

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
          <div className="ph-photo">
            <SitePhoto
              name="air-freight-night-loading"
              alt="Air cargo pallets being loaded onto a freighter aircraft at night"
              priority
              sizes="(max-width: 860px) 100vw, 480px"
            />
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
