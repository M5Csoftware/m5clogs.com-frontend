import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { QuoteForm } from "@/components/forms/quote-form";
import { VolumetricCheck } from "../volumetric-check";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function GetAQuoteView() {
  return (
    <main id="main">
      <HomeMotion />

      <section className="page-hero page-hero-with-photo">
        <div className="page-hero-photo-bg" aria-hidden="true">
          <SitePhoto
            name="quote-business-owner"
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
            <span>Get a quote</span>
          </nav>
          <h1>Get your export rate</h1>
          <p className="page-lead">
            See an indicative price range now. The export desk confirms your
            exact quote the same working day.
          </p>
        </div>
      </section>

      <section className="content-section surface-section">
        <div className="container split-layout">
          <QuoteForm />

          <div>
            <h2>How we price</h2>
            <p>
              You pay the higher of actual weight and volumetric weight.
              Volumetric weight is L × W × H in cm ÷ 5,000.
            </p>

            <VolumetricCheck />

            <ul className="check-list">
              <li>
                Rates exclude GST and destination duties unless you choose DDP
              </li>
              <li>No handling fees added after pickup</li>
              <li>Bulk and contract rates for 500+ parcels a month</li>
            </ul>

            <p className="small muted">
              Prefer to talk?{" "}
              <a {...waProps}>
                {siteConfig.whatsappNumber
                  ? "WhatsApp the export desk"
                  : "Email the export desk"}
              </a>{" "}
              or call <a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phone}</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}