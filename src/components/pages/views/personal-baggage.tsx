import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function PersonalBaggageView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true">
          <SitePhoto
            name="baggage-student"
            alt=""
            decorative
            priority
            sizes="100vw"
          />
        </div>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Services › Personal baggage
          </nav>
          <h1>Send your belongings abroad, without the airline excess fees</h1>
          <p className="lead">
            Moving for study, work or family? We collect your boxes, pack them
            properly, clear customs and deliver them to your new address.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-primary">
              Get a baggage quote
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
            <h2>Who uses it</h2>
          </div>
          <div className="trio">
            <div className="media-card" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="baggage-student"
                  alt="Student packing luggage and boxes for studying abroad"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="mc-body">
                <h3>Students</h3>
                <p>
                  Clothes, books and kitchen essentials for your first semester
                  abroad.
                </p>
              </div>
            </div>
            <div className="media-card" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="hub-weighing-parcels"
                  alt="Personal effects boxes being weighed and measured at the M5C hub"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="mc-body">
                <h3>Working professionals</h3>
                <p>Personal effects when you start a new job overseas.</p>
              </div>
            </div>
            <div className="media-card" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="household-relocation"
                  alt="Family household boxes prepared for international relocation"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="mc-body">
                <h3>Families relocating</h3>
                <p>
                  Larger moves by air or sea, with shared-container options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <div>
            <h2>How it works</h2>
            <ol className="ticks" style={{ listStyle: "none" }}>
              <li>Share a list of items and an approximate weight</li>
              <li>
                We confirm the route, price and documents you&apos;ll need
              </li>
              <li>Pickup from your home, with packing on request</li>
              <li>Customs clearance and delivery to your door abroad</li>
            </ol>
          </div>
          <div className="form-card" data-reveal>
            <h3>Documents you&apos;ll usually need</h3>
            <p>
              Passport and visa copies, a packing list of items with values, and
              your address abroad. Rules differ by country, so the desk confirms
              what yours needs.
            </p>
            <Link href="/know-your-customer" className="btn btn-ghost">
              See KYC requirements
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
