import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps, portals } from "../links";
import { TrackForm } from "@/components/forms/track-form";

export function TrackView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Track
          </nav>
          <h1>Track your shipment</h1>
          <p className="lead">
            Enter an AWB, container number or M5C reference. You can track
            several at once, separated by commas.
          </p>
          <TrackForm />
        </div>
      </section>
      <section>
        <div className="wrap split">
          <div>
            <h2>What the statuses mean</h2>
            <ul className="timeline">
              <li>
                <b>Booked</b>
                <br />
                <span className="muted small">
                  Shipment created; pickup scheduled.
                </span>
              </li>
              <li>
                <b>Picked up</b>
                <br />
                <span className="muted small">
                  Collected and on the way to the Dwarka hub.
                </span>
              </li>
              <li>
                <b>Export cleared</b> <span className="chip ok">✓ Cleared</span>
                <br />
                <span className="muted small">
                  Indian customs has given Let Export Order.
                </span>
              </li>
              <li className="now">
                <b>In transit</b>{" "}
                <span className="chip transit">◷ In transit</span>
                <br />
                <span className="muted small">
                  With the postal, express or freight carrier.
                </span>
              </li>
              <li>
                <b>Customs hold</b>{" "}
                <span className="chip hold">⚠ Customs hold</span>
                <br />
                <span className="muted small">
                  Destination customs needs information. The desk will contact
                  you.
                </span>
              </li>
              <li>
                <b>Delivered</b>
                <br />
                <span className="muted small">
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
            <div className="btn-row">
              <a
                href={portals.ecom}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                E-commerce login
              </a>
              <a
                href={portals.courier}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Courier login
              </a>
            </div>
            <p className="small muted" style={{ marginTop: "16px" }}>
              Problem with a shipment?{" "}
              <Link href="/raise-a-ticket">Raise a ticket</Link> or{" "}
              <a {...waProps}>WhatsApp the desk</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
