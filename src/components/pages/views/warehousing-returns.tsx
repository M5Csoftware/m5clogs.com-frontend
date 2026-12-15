import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";

export function WarehousingReturnsView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap ph-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › Services › Warehousing and returns
            </nav>
            <h1>Stock closer to buyers. Bring returns home cheaper.</h1>
            <p className="lead">
              Explore overseas inventory storage for faster local delivery,
              prepare stock for Amazon FBA, and consolidate international
              returns instead of writing them off.
            </p>
            <div className="btn-row" style={{ marginTop: "24px" }}>
              <Link href="/get-a-quote" className="btn btn-primary">
                Plan my overseas stock
              </Link>
              <a {...waProps} className="btn btn-onnavy">
                {siteConfig.whatsappNumber
                  ? "WhatsApp the desk"
                  : "Email the desk"}
              </a>
            </div>
          </div>
          <div aria-hidden="true">
            <svg viewBox="0 0 320 240">
              <path
                d="M40 100 L160 40 L280 100 V210 H40Z"
                fill="#282828"
                stroke="rgba(255,255,255,.2)"
              />
              <rect x="90" y="130" width="140" height="80" fill="#1D1D1D" />
              <g fill="#E3A649">
                <rect x="104" y="170" width="34" height="30" />
                <rect x="144" y="170" width="34" height="30" />
                <rect x="184" y="170" width="34" height="30" />
                <rect x="124" y="138" width="34" height="30" />
                <rect x="164" y="138" width="34" height="30" />
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Three ways it pays back</h2>
          </div>
          <div className="trio">
            <div className="media-card" data-reveal>
              <div className="card-media">
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect x="0" y="150" width="320" height="30" fill="#E6E6E6" />
                  <circle
                    cx="96"
                    cy="84"
                    r="44"
                    fill="#FFFFFF"
                    stroke="#1D1D1D"
                    strokeWidth="4"
                  />
                  <path
                    d="M52 84h88M96 40c16 14 16 74 0 88M96 40c-16 14-16 74 0 88"
                    stroke="#1D1D1D"
                    strokeWidth="3"
                    fill="none"
                  />
                  <path
                    d="M96 60c-10 0-16 8-16 16 0 12 16 26 16 26s16-14 16-26c0-8-6-16-16-16z"
                    fill="#E92147"
                  />
                  <rect
                    x="170"
                    y="98"
                    width="80"
                    height="44"
                    rx="4"
                    fill="#1D1D1D"
                  />
                  <path d="M250 112h26l14 16v14h-40z" fill="#E92147" />
                  <circle
                    cx="196"
                    cy="146"
                    r="9"
                    fill="#1D1D1D"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                  <circle
                    cx="268"
                    cy="146"
                    r="9"
                    fill="#1D1D1D"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="mc-body">
                <h3>Faster delivery abroad</h3>
                <p>
                  Ship in bulk by sea or air, then deliver locally in days.
                  Domestic delivery at destination wins more marketplace buy
                  boxes.
                </p>
              </div>
            </div>
            <div className="media-card" data-reveal>
              <div className="card-media">
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect x="0" y="150" width="320" height="30" fill="#E6E6E6" />
                  <g transform="translate(110 40) scale(1.6)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                  <path
                    d="M166 102 L196 87 L196 108 L166 123Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M170 106 L190 96 M170 112 L186 104"
                    stroke="#1D1D1D"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="mc-body">
                <h3>Amazon FBA prep</h3>
                <p>
                  Labelling, bundling and carton prep to Amazon&apos;s
                  standards, delivered to the fulfilment centre on appointment.
                </p>
              </div>
            </div>
            <div className="media-card" data-reveal>
              <div className="card-media">
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect x="0" y="150" width="320" height="30" fill="#E6E6E6" />
                  <g transform="translate(60 60) scale(1)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                  <g transform="translate(220 60) scale(1)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                  <path
                    d="M130 80 H196"
                    stroke="#E92147"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M186 70l12 10-12 10"
                    fill="none"
                    stroke="#E92147"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M196 112 H130"
                    stroke="#1D1D1D"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M140 102l-12 10 12 10"
                    fill="none"
                    stroke="#1D1D1D"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="mc-body">
                <h3>Returns consolidation</h3>
                <p>
                  Returns collected at destination, inspected, and either
                  restocked for resale or shipped home together in one
                  consignment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <h2>Losing money on international returns?</h2>
          <p>
            Tell us your monthly return volume by country. We&apos;ll show you
            the consolidation cost against what you lose today.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-light">
              Get a returns plan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
