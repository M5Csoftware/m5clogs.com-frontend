import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";

export function PersonalBaggageView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Services › Personal baggage
          </nav>
          <h1>Send your belongings abroad, without the airline excess fees</h1>
          <p className="lead">
            Moving for study, work or family? We collect your boxes, pack them
            properly, clear customs and deliver them to your new address.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-primary">
              Get a baggage quote
            </Link>
            <a {...waProps} className="btn btn-onnavy">
              {siteConfig.whatsappNumber
                ? "WhatsApp the desk"
                : "Email the desk"}
            </a>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Who uses it</h2>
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
                  <rect x="96" y="116" width="128" height="14" fill="#E92147" />
                  <rect
                    x="104"
                    y="102"
                    width="112"
                    height="14"
                    fill="#1D1D1D"
                  />
                  <rect x="92" y="130" width="136" height="16" fill="#BDBDBD" />
                  <path d="M160 34 L230 62 L160 90 L90 62Z" fill="#1D1D1D" />
                  <path d="M128 76v18c18 10 46 10 64 0V76" fill="#1D1D1D" />
                  <path d="M222 66v26" stroke="#E92147" strokeWidth="4" />
                </svg>
              </div>
              <div className="mc-body">
                <h3>Students</h3>
                <p>
                  Clothes, books and kitchen essentials for your first semester
                  abroad.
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
                  <rect
                    x="100"
                    y="64"
                    width="120"
                    height="84"
                    rx="10"
                    fill="#1D1D1D"
                  />
                  <rect
                    x="138"
                    y="48"
                    width="44"
                    height="18"
                    rx="4"
                    fill="none"
                    stroke="#1D1D1D"
                    strokeWidth="6"
                  />
                  <rect x="100" y="96" width="120" height="8" fill="#E92147" />
                  <rect
                    x="150"
                    y="90"
                    width="20"
                    height="20"
                    rx="3"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <div className="mc-body">
                <h3>Working professionals</h3>
                <p>Personal effects when you start a new job overseas.</p>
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
                  <path d="M70 92 L130 50 L190 92 V150 H70Z" fill="#1D1D1D" />
                  <rect x="116" y="112" width="28" height="38" fill="#E92147" />
                  <g transform="translate(200 90) scale(0.8)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                  <g transform="translate(236 104) scale(0.6)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                </svg>
              </div>
              <div className="mc-body">
                <h3>Families relocating</h3>
                <p>
                  Larger moves by air or sea, with shared-container options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <div>
            <h2>How it works</h2>
            <ol className="ticks" style={{ listStyle: "none" }}>
              <li>Share a list of items and an approximate weight</li>
              <li>
                We confirm the route, price and documents you&apos;ll need
              </li>
              <li>Pickup from your home, with packing on request</li>
              <li>Customs clearance and delivery to your door abroad</li>
            </ol>
          </div>
          <div className="form-card" data-reveal>
            <h3>Documents you&apos;ll usually need</h3>
            <p>
              Passport and visa copies, a packing list of items with values, and
              your address abroad. Rules differ by country, so the desk confirms
              what yours needs.
            </p>
            <Link href="/know-your-customer" className="btn btn-ghost">
              See KYC requirements
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
