import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { SeaFreightForm } from "@/components/forms/sea-freight-form";
import { siteConfig } from "@/lib/site-config";

export function SeaFreightView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />

      <section className="page-hero">
        <div className="wrap ph-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › Services › Sea freight
            </nav>
            <h1>FCL and LCL sea freight, from factory to foreign port</h1>
            <p className="lead">
              Share a container from 1 CBM or book a full 20 ft or 40 ft. We
              handle stuffing, ICD clearance, port handling and destination
              delivery, including Amazon FBA warehouses.
            </p>
            <div className="btn-row" style={{ marginTop: "24px" }}>
              <a href="#sea-freight-form" className="btn btn-primary">
                Request sea freight rates
              </a>
              <a {...waProps} className="btn btn-onnavy">
                {siteConfig.whatsappNumber
                  ? "WhatsApp the freight desk"
                  : "Email the freight desk"}
              </a>
            </div>
          </div>
          <div aria-hidden="true">
            <svg viewBox="0 0 320 240">
              <path
                d="M0 190 Q 26 180 52 190 T 104 190 T 156 190 T 208 190 T 260 190 T 320 190 V240 H0Z"
                fill="#282828"
              />
              <path d="M40 140 H280 L262 186 H58 Z" fill="#fff" />
              <rect x="70" y="100" width="52" height="40" fill="#FFFFFF" />
              <rect x="126" y="100" width="52" height="40" fill="#E92147" />
              <rect x="182" y="100" width="52" height="40" fill="#0E7C70" />
              <rect x="98" y="58" width="52" height="40" fill="#E92147" />
              <rect x="154" y="58" width="52" height="40" fill="#FFFFFF" />
            </svg>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Pick the container that fits the order</h2>
          </div>
          <div className="table-scroll">
            <table className="compare" data-reveal>
              <thead>
                <tr>
                  <th scope="col">Option</th>
                  <th scope="col">Best for</th>
                  <th scope="col">How it&apos;s priced</th>
                  <th scope="col">Typical transit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">LCL (shared container)</th>
                  <td>1–15 CBM, first export orders, samples in bulk</td>
                  <td>Per CBM or per tonne, whichever is higher</td>
                  <td>Varies by lane</td>
                </tr>
                <tr>
                  <th scope="row">FCL 20 ft</th>
                  <td>About 25–28 CBM or heavy goods</td>
                  <td>Per container</td>
                  <td>Varies by lane</td>
                </tr>
                <tr>
                  <th scope="row">FCL 40 ft / 40 ft HC</th>
                  <td>About 55–68 CBM, furniture, textiles</td>
                  <td>Per container</td>
                  <td>Varies by lane</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: "12px" }}>
            Transit depends on lane, port congestion and vessel schedules. Your
            quote states the estimate for your lane.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap split">
          <div>
            <h2>What&apos;s included</h2>
            <ul className="ticks">
              <li>Factory stuffing or warehouse consolidation in Delhi NCR</li>
              <li>
                ICD clearance (Tughlakabad, Patparganj, Dadri) or port clearance
              </li>
              <li>Rail or road to Nhava Sheva and Mundra</li>
              <li>
                Bill of lading, certificate of origin and export documents
              </li>
              <li>
                Destination delivery including Amazon FBA and 3PL appointments
              </li>
            </ul>
          </div>
          <div className="form-card" data-reveal>
            <h3>Too small for a full container?</h3>
            <p>
              LCL lets you ship a few pallets by sea at a fraction of air cost.
              We consolidate weekly from Delhi NCR.
            </p>
            <a href="#sea-freight-form" className="btn btn-primary">
              Get an LCL quote
            </a>
          </div>
        </div>
      </section>

      <section className="cta-band" id="sea-freight-form">
        <div className="wrap" style={{ maxWidth: 720, margin: "0 auto" }}>
          <h2>Request sea freight rates</h2>
          <p>
            Tell us volume, commodity and destination port. We&apos;ll send FCL
            and LCL options side by side.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap" style={{ maxWidth: 720, margin: "0 auto" }}>
          <SeaFreightForm />
        </div>
      </section>
    </main>
  );
}
