import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { QuoteForm } from "@/components/forms/quote-form";
import { VolumetricCheck } from "../volumetric-check";

export function GetAQuoteView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Get a quote
          </nav>
          <h1>Get your export rate</h1>
          <p className="lead">
            See an indicative price range now. The export desk confirms your
            exact quote the same working day.
          </p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <QuoteForm />
          <div>
            <h2>How we price</h2>
            <p>
              You pay the higher of actual weight and volumetric weight.
              Volumetric weight is L × W × H in cm ÷ 5,000.
            </p>
            <VolumetricCheck />
            <ul className="ticks">
              <li>
                Rates exclude GST and destination duties unless you choose DDP
              </li>
              <li>No handling fees added after pickup</li>
              <li>Bulk and contract rates for 500+ parcels a month</li>
            </ul>
            <p className="small muted">
              Prefer to talk? <a {...waProps}>WhatsApp the export desk</a> or
              call <a href="tel:+911147111700">+91 11 4711 1700</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
