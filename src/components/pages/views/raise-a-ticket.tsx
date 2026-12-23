import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { SupportTicketForm } from "@/components/forms/support-ticket-form";
import { siteConfig } from "@/lib/site-config";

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
            here. Your email app will open with the ticket details; the export
            desk receives your request when you send the email.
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
                Your email app opens with the ticket details. Send the email so
                the export desk receives your request.
              </li>
              <li>
                The export desk follows up after receiving your request.
              </li>
              <li>
                For damage or missing items, include photos with your request.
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
                  {siteConfig.whatsappNumber
                    ? "WhatsApp the desk"
                    : "Email the desk"}
                </a>
                <a href={`tel:${siteConfig.phoneLink}`} className="btn btn-ghost">
                  Call {siteConfig.phone}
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
