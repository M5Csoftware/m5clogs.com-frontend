import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { LeadForm } from "@/components/forms/lead-form";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function ContactView() {
  return (
    <main id="main">
      <HomeMotion />
      <section className="page-hero page-hero-with-photo">
        <div className="page-hero-photo-bg" aria-hidden="true">
          <SitePhoto
            name="support-agent"
            alt=""
            decorative
            priority
            sizes="100vw"
          />
        </div>
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </nav>
          <h1>Talk to the export desk</h1>
          <p className="page-lead">
            Questions about a route, a product or a stuck shipment? We reply on
            WhatsApp and phone during working hours, and the same working day by
            email.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="container split-layout">
          <div>
            <h2>Reach us</h2>
            <dl className="contact-details">
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phone}</a>
              </dd>
              <dt>{siteConfig.whatsappNumber ? "WhatsApp" : "Message"}</dt>
              <dd>
                <a {...waProps}>
                  {siteConfig.whatsappNumber
                    ? "Message the desk"
                    : "Email the desk"}
                </a>
              </dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </dd>
              <dt>Hub</dt>
              <dd>{siteConfig.address}</dd>
              <dt>Hours</dt>
              <dd>Mon–Sat, [9:30 am–7:00 pm IST]</dd>
              <dt>Support</dt>
              <dd>
                <Link href="/raise-a-ticket">Raise a ticket</Link>
              </dd>
              <dt>Grievances</dt>
              <dd>
                <Link href="/privacy-policy">Grievance Officer details</Link>
              </dd>
            </dl>
            <div aria-hidden="true" className="contact-map">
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
            <p className="small-note contact-map-link">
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
