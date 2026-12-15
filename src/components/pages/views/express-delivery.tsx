import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";

export function ExpressDeliveryView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Services › Express delivery
          </nav>
          <h1>Express delivery for shipments that can&apos;t wait</h1>
          <p className="lead">
            Documents, samples and urgent parcels sent door to door through
            major express networks, with export customs cleared by our desk
            before dispatch.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-primary">
              Get an express rate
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
            <h2>When express is the right choice</h2>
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
                  <g transform="translate(90 64) scale(1.1)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                  <g transform="translate(150 78) scale(0.8)">
                    <path d="M30 0 L60 15 L30 30 L0 15Z" fill="#F2C47A" />
                    <path d="M0 15 L30 30 L30 65 L0 50Z" fill="#E3A649" />
                    <path d="M60 15 L30 30 L30 65 L60 50Z" fill="#B8781F" />
                    <path
                      d="M15 7.5 L45 22.5 L45 30 L15 15Z"
                      fill="#FFFFFF"
                      fillOpacity=".5"
                    />
                  </g>
                  <rect
                    x="196"
                    y="46"
                    width="78"
                    height="52"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#E6E6E6"
                    strokeWidth="2"
                  />
                  <text
                    x="235"
                    y="78"
                    textAnchor="middle"
                    fontFamily="Sansation,Lato,sans-serif"
                    fontWeight="700"
                    fontSize="14"
                    fill="#E92147"
                  >
                    SAMPLE
                  </text>
                </svg>
              </div>
              <div className="mc-body">
                <h3>Samples for buyers</h3>
                <p>
                  Get product samples in front of an overseas buyer within days,
                  while the deal is warm.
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
                  <rect
                    x="92"
                    y="44"
                    width="136"
                    height="96"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#E6E6E6"
                    strokeWidth="2"
                  />
                  <path
                    d="M92 50 L160 100 L228 50"
                    fill="none"
                    stroke="#1D1D1D"
                    strokeWidth="4"
                  />
                  <circle cx="228" cy="132" r="22" fill="#E92147" />
                  <path
                    d="M218 132l7 7 13-14"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="mc-body">
                <h3>Urgent documents</h3>
                <p>
                  Contracts, certificates and shipping documents that need a
                  signature at the other end.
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
                    x="110"
                    y="82"
                    width="100"
                    height="62"
                    rx="6"
                    fill="#1D1D1D"
                  />
                  <path d="M110 82 L130 52 H190 L210 82Z" fill="#3A3A3A" />
                  <path d="M160 92 l14 14 -14 22 -14 -22z" fill="#E92147" />
                  <path
                    d="M146 106h28"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeOpacity=".6"
                  />
                </svg>
              </div>
              <div className="mc-body">
                <h3>High-value orders</h3>
                <p>
                  Jewellery and premium products that need full tracking and
                  fewer hand-offs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <div>
            <h2>What&apos;s included</h2>
            <ul className="ticks">
              <li>Pickup across Delhi NCR, or drop at our Dwarka hub</li>
              <li>Weighing, volumetric check and packing advice</li>
              <li>Export customs clearance before dispatch</li>
              <li>Door-to-door delivery with one tracking link</li>
              <li>DDP option so the receiver pays nothing on arrival</li>
            </ul>
          </div>
          <div className="form-card" data-reveal>
            <h3>Transit times</h3>
            <p>
              Transit times vary by destination and service. Your quote states
              the estimate for your shipment.
            </p>
            <Link href="/get-a-quote" className="btn btn-primary">
              Get an express rate
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
