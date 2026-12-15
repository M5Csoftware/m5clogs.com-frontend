import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { LeadForm } from "@/components/forms/lead-form";

export function ContactView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Contact
          </nav>
          <h1>Talk to the export desk</h1>
          <p className="lead">
            Questions about a route, a product or a stuck shipment? We reply on
            WhatsApp and phone during working hours, and the same working day by
            email.
          </p>
        </div>
      </section>
      <section>
        <div className="wrap split">
          <div>
            <h2>Reach us</h2>
            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "14px 20px",
              }}
            >
              <dt className="muted">Phone</dt>
              <dd style={{ margin: "0" }}>
                <a href="tel:+911147111700">+91 11 4711 1700</a>
              </dd>
              <dt className="muted">WhatsApp</dt>
              <dd style={{ margin: "0" }}>
                <a {...waProps}>Message the desk</a>
              </dd>
              <dt className="muted">Email</dt>
              <dd style={{ margin: "0" }}>
                <a href="mailto:info@m5clogs.com">info@m5clogs.com</a>
              </dd>
              <dt className="muted">Hub</dt>
              <dd style={{ margin: "0" }}>
                Khasra No. 91, Bamnoli Village, Dwarka Sector 28, New Delhi
                110061
              </dd>
              <dt className="muted">Hours</dt>
              <dd style={{ margin: "0" }}>Mon–Sat, [9:30 am–7:00 pm IST]</dd>
              <dt className="muted">Support</dt>
              <dd style={{ margin: "0" }}>
                <Link href="/raise-a-ticket">Raise a ticket</Link>
              </dd>
              <dt className="muted">Grievances</dt>
              <dd style={{ margin: "0" }}>
                <Link href="/privacy-policy">Grievance Officer details</Link>
              </dd>
            </dl>
            <div
              style={{
                marginTop: "28px",
                borderRadius: "var(--r-md)",
                overflow: "hidden",
                border: "1px solid var(--steel1)",
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 520 240">
                <rect width="520" height="240" fill="#EEF1F5" />
                <path
                  d="M0 70H520M0 160H520M120 0V240M330 0V240"
                  stroke="#fff"
                  strokeWidth="14"
                />
                <path
                  d="M0 120 Q 260 90 520 140"
                  stroke="#fff"
                  strokeWidth="22"
                  fill="none"
                />
                <text
                  x="20"
                  y="108"
                  fontFamily="Lato, sans-serif"
                  fontSize="12"
                  fill="#64748B"
                >
                  Dwarka Expressway
                </text>
                <circle cx="250" cy="112" r="12" fill="#E92147" />
                <circle
                  cx="250"
                  cy="112"
                  r="26"
                  fill="#E92147"
                  fillOpacity=".15"
                />
                <text
                  x="270"
                  y="96"
                  fontFamily="Sansation, Lato, sans-serif"
                  fontWeight="700"
                  fontSize="14"
                  fill="#1D1D1D"
                >
                  M5C hub, Sector 28
                </text>
              </svg>
            </div>
            <p className="small">
              <a
                href="https://maps.google.com/?q=Bamnoli+Dwarka+Sector+28+New+Delhi+110061"
                target="_blank"
                rel="noopener"
              >
                Open in Google Maps
              </a>
            </p>
          </div>
          <LeadForm kind="contact" />
        </div>
      </section>
    </main>
  );
}
