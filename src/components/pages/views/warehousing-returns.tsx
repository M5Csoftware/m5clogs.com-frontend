import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function WarehousingReturnsView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap ph-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › Services › Warehousing and returns
            </nav>
            <h1>Stock closer to buyers. Bring returns home cheaper.</h1>
            <p className="lead">
              Explore overseas inventory storage for faster local delivery,
              prepare stock for Amazon FBA, and consolidate international
              returns instead of writing them off.
            </p>
            <div className="btn-row" style={{ marginTop: "24px" }}>
              <Link href="/get-a-quote" className="btn btn-primary">
                Plan my overseas stock
              </Link>
              <a {...waProps} className="btn btn-onnavy">
                {siteConfig.whatsappNumber
                  ? "WhatsApp the desk"
                  : "Email the desk"}
              </a>
            </div>
          </div>
          <div className="ph-photo">
            <SitePhoto
              name="fba-pallet"
              alt="Prepared export pallet inside an overseas fulfilment warehouse"
              priority
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Three ways it pays back</h2>
          </div>
          <div className="trio">
            <div className="media-card" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="delivery-abroad"
                  alt="Fast local delivery to an overseas customer"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="mc-body">
                <h3>Faster delivery abroad</h3>
                <p>
                  Ship in bulk by sea or air, then deliver locally in days.
                  Domestic delivery at destination wins more marketplace buy
                  boxes.
                </p>
              </div>
            </div>
            <div className="media-card" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="fba-pallet"
                  alt="Cartons labelled and palletised for Amazon FBA fulfilment"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="mc-body">
                <h3>Amazon FBA prep</h3>
                <p>
                  Labelling, bundling and carton prep to Amazon&apos;s
                  standards, delivered to the fulfilment centre on appointment.
                </p>
              </div>
            </div>
            <div className="media-card" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="returns-sorting"
                  alt="Warehouse team sorting international return parcels"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="mc-body">
                <h3>Returns consolidation</h3>
                <p>
                  Returns collected at destination, inspected, and either
                  restocked for resale or shipped home together in one
                  consignment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <h2>Losing money on international returns?</h2>
          <p>
            Tell us your monthly return volume by country. We&apos;ll show you
            the consolidation cost against what you lose today.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-light">
              Get a returns plan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
