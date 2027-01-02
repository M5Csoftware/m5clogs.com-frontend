import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps, portals } from "../links";
import { TrackForm } from "@/components/forms/track-form";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function TrackView() {
  return (
    <main id="main">
      <HomeMotion />
      <section className="page-hero page-hero-with-photo">
        <div className="page-hero-photo-bg" aria-hidden="true">
          <SitePhoto
            name="tracking-phone"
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
            <span>Track</span>
          </nav>
          <h1>Track your shipment</h1>
          <p className="page-lead">
            Enter an AWB, container number or M5C reference. You can track
            several at once, separated by commas.
          </p>
          <TrackForm />
        </div>
      </section>
      <section className="content-section">
        <div className="container split-layout">
          <div>
            <h2>What the statuses mean</h2>
            <ul className="track-timeline">
              <li>
                <strong>Booked</strong>
                <br />
                <span className="small-note">
                  Shipment created; pickup scheduled.
                </span>
              </li>
              <li>
                <strong>Picked up</strong>
                <br />
                <span className="small-note">
                  Collected and on the way to the Dwarka hub.
                </span>
              </li>
              <li>
                <strong>Export cleared</strong>{" "}
                <span className="track-chip track-chip-ok">✓ Cleared</span>
                <br />
                <span className="small-note">
                  Indian customs has given Let Export Order.
                </span>
              </li>
              <li className="now">
                <strong>In transit</strong>{" "}
                <span className="track-chip track-chip-transit">
                  ◷ In transit
                </span>
                <br />
                <span className="small-note">
                  With the postal, express or freight carrier.
                </span>
              </li>
              <li>
                <strong>Customs hold</strong>{" "}
                <span className="track-chip track-chip-hold">
                  ⚠ Customs hold
                </span>
                <br />
                <span className="small-note">
                  Destination customs needs information. The desk will contact
                  you.
                </span>
              </li>
              <li>
                <strong>Delivered</strong>
                <br />
                <span className="small-note">
                  Proof of delivery available in the portal.
                </span>
              </li>
            </ul>
          </div>
          <div className="form-card" data-reveal>
            <h3>Shipping regularly?</h3>
            <p>
              Log in to the client portal for every shipment in one place,
              invoices and downloadable proof of delivery.
            </p>
            <div className="button-row">
              <a
                href={portals.ecom}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                E-commerce login
              </a>
              <a
                href={portals.courier}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                Courier login
              </a>
            </div>
            <p className="small-note track-help">
              Problem with a shipment?{" "}
              <Link href="/raise-a-ticket">Raise a ticket</Link> or{" "}
              <a {...waProps}>
                {siteConfig.whatsappNumber
                  ? "WhatsApp the desk"
                  : "Email the desk"}
              </a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
