import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function ExpressDeliveryView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true">
          <SitePhoto
            name="pickup-van-loading"
            alt=""
            decorative
            priority
            sizes="100vw"
          />
        </div>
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
                <SitePhoto
                  name="business-samples"
                  alt="Product samples packed and ready for express overseas delivery"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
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
                <SitePhoto
                  name="export-documents-stamp"
                  alt="Urgent contracts and export documents being cleared"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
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
                <SitePhoto
                  name="jewellery-packing"
                  alt="High-value jewellery being carefully packed for insured express shipping"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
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
