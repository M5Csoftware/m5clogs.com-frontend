import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { LeadForm } from "@/components/forms/lead-form";
import { SitePhoto } from "../site-photo";

export function CustomsExportAdvisoryView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap ph-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › Services › Customs and export
              advisory
            </nav>
            <h1>Clear customs the first time</h1>
            <p className="lead">
              Holds, penalties and unclaimed incentives usually start with one
              wrong line on a document. Our export desk checks the paperwork
              before your shipment moves, and files it on the route that suits
              your goods.
            </p>
            <div className="btn-row" style={{ marginTop: "24px" }}>
              <a href="#healthcheck" className="btn btn-primary">
                Book a free export health check
              </a>
              <a {...waProps} className="btn btn-onnavy">
                Ask a customs question
              </a>
            </div>
          </div>
          <div className="ph-photo">
            <SitePhoto
              name="export-documents-stamp"
              alt="Export invoice and customs declaration documents being stamped"
              priority
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>What the export desk handles</h2>
          </div>
          <div className="cats">
            <div data-reveal>
              <b>Route selection</b>Gift, normal courier, CSB-V, CSB-V for
              MSMEs, postal electronic declaration or full shipping bill, chosen
              on value and incentives
            </div>
            <div data-reveal>
              <b>HS classification</b>The right code for each product, so duty,
              incentives and destination rules line up
            </div>
            <div data-reveal>
              <b>Document review</b>Invoice, packing list, declared value, AD
              code and IEC checked before pickup
            </div>
            <div data-reveal>
              <b>Incentive filing</b>RoDTEP, Duty Drawback and RoSCTL claims on
              eligible courier and postal exports
            </div>
            <div data-reveal>
              <b>Restricted goods</b>Advice on gemstones, Ayurveda, food,
              cosmetics and batteries by destination
            </div>
            <div data-reveal>
              <b>New exporter setup</b>IEC, AD code registration and
              first-shipment walkthrough
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper" id="healthcheck">
        <div className="wrap split">
          <div>
            <h2>Free 15-minute export health check</h2>
            <p>
              Tell us what you ship and where. A member of the export desk will
              call you and review:
            </p>
            <ul className="ticks">
              <li>Whether you&apos;re on the cheapest compliant route</li>
              <li>Incentives you may be leaving unclaimed</li>
              <li>Paperwork gaps that cause holds</li>
              <li>Packaging that&apos;s costing you volumetric weight</li>
            </ul>
          </div>
          <LeadForm kind="health-check" />
        </div>
      </section>
    </main>
  );
}
