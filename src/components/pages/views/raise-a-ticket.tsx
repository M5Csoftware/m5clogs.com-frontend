import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { SupportTicketForm } from "@/components/forms/support-ticket-form";

export function RaiseATicketView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Features › Raise a ticket
          </nav>
          <h1>Raise a ticket</h1>
          <p className="lead">
            Something not right with a shipment, an invoice or a pickup? Tell us
            here and you&apos;ll get a ticket number straight away. The export
            desk replies within [4 working hours].
          </p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <SupportTicketForm />
          <div>
            <h2>What happens next</h2>
            <ol className="ticks" style={{ listStyle: "none" }}>
              <li>
                You get a ticket number on screen. Keep it for follow-ups.
              </li>
              <li>
                The export desk replies within [4 working hours], or sooner for
                urgent shipments.
              </li>
              <li>
                For damage or missing items, send photos on WhatsApp with your
                ticket number.
              </li>
              <li>We update you until the ticket is closed.</li>
            </ol>
            <div
              className="form-card"
              style={{ marginTop: "20px" }}
              data-reveal
            >
              <h3>Need to add to an open ticket?</h3>
              <p>
                Message the desk with your ticket number, or email
                info@m5clogs.com with it in the subject.
              </p>
              <div className="btn-row">
                <a {...waProps} className="btn btn-ghost">
                  WhatsApp the desk
                </a>
                <a href="tel:+911147111700" className="btn btn-ghost">
                  Call +91 11 4711 1700
                </a>
              </div>
            </div>
            <p className="small muted" style={{ marginTop: "16px" }}>
              Damage and loss claims follow the time limits in our{" "}
              <Link href="/terms">Terms and Conditions</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
