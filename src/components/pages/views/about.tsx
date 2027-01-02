import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function AboutView() {
  return (
    <main id="main" className="about-page">
      <HomeMotion />
      <section className="page-hero page-hero-with-photo">
        <div className="page-hero-photo-bg" aria-hidden="true">
          <SitePhoto
            name="about-delhi-expressway"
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
            <span>About</span>
          </nav>
          <h1>Three decades of express and freight, built into one company</h1>
          <p className="page-lead">
            Founded in 2023 on 30 years of industry experience, M5C Logistics
            connects Indian businesses with five major overseas markets, backed
            by 300+ professionals in India and abroad.
          </p>
        </div>
      </section>
      <section className="about-stats-wrap">
        <div className="container">
          <div className="about-stats" role="list">
            <div role="listitem" data-reveal>
              <b>30</b>
              <span>years in express and freight</span>
            </div>
            <div role="listitem" data-reveal>
              <b>300+</b>
              <span>professionals, India and abroad</span>
            </div>
            <div role="listitem" data-reveal>
              <b>6</b>
              <span>international markets</span>
            </div>
            <div role="listitem" data-reveal>
              <b>2023</b>
              <span>company incorporated</span>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="story-h" className="content-section">
        <div className="container story">
          <div className="story-text">
            <h2 id="story-h">Our story</h2>
            <p>
              M5C Logistics began with a simple idea: Indian exporters deserve a
              logistics partner who knows every route and every rule, and who
              stays accountable after pickup. Our founders spent three decades
              inside the express and freight industry, building carrier
              relationships and learning where shipments go wrong.
            </p>
            <p>
              In 2023 that experience became M 5 Continent Logistics Solution
              Pvt. Ltd. From a head office in Delhi and hubs in Ahmedabad,
              Mumbai and Ludhiana, we now move air freight, sea freight, express
              parcels and e-commerce orders to five major overseas markets, with
              an imports lane from Korea.
            </p>
            <p>
              We grew by keeping three promises: reliable transit, compliant
              clearance and fair, transparent pricing. They still guide every
              quote we send.
            </p>
          </div>
          <aside
            className="story-quote"
            aria-label="Our commitment"
            data-reveal
          >
            <p>
              Strong relationships with clients and partners, clear pricing, and
              a team that delivers on every commitment.
            </p>
            <span>The M5C leadership team</span>
          </aside>
        </div>
      </section>
      <section
        aria-labelledby="ops-h"
        className="content-section about-operations"
      >
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="ops-h">Inside our operations</h2>
            <p>
              From the cargo terminal to the customs desk, every step is handled
              by our own team.
            </p>
          </div>
          <div className="ops-grid">
            <Link href="/air-freight" className="ops-tile wide" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="air-freight-night-loading"
                  alt="Air cargo pallets being loaded into a freighter aircraft at night"
                  sizes="(max-width: 860px) 100vw, 66vw"
                />
              </div>
              <div className="ops-cap">
                <h3>Air freight</h3>
                <p>Air cargo from IGI Delhi, booked and cleared by one desk</p>
              </div>
            </Link>
            <Link href="/warehousing-returns" className="ops-tile" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="fba-pallet"
                  alt="Export cartons stacked on a pallet inside the warehouse"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="ops-cap">
                <h3>Warehousing</h3>
                <p>Storage, consolidation and returns, in India and overseas</p>
              </div>
            </Link>
            <Link
              href="/customs-export-advisory"
              className="ops-tile"
              data-reveal
            >
              <div className="card-media">
                <SitePhoto
                  name="export-documents-stamp"
                  alt="Export documentation and customs clearance desk"
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
              </div>
              <div className="ops-cap">
                <h3>Customs clearance</h3>
                <p>
                  Shipping bills, CSB and postal filings checked before dispatch
                </p>
              </div>
            </Link>
            <Link href="/sea-freight" className="ops-tile wide" data-reveal>
              <div className="card-media">
                <SitePhoto
                  name="sea-freight-container-ship"
                  alt="Container ship docked beneath gantry cranes at a sea port"
                  sizes="(max-width: 860px) 100vw, 66vw"
                />
              </div>
              <div className="ops-cap">
                <h3>Sea freight</h3>
                <p>FCL and LCL from Delhi NCR via ICD and west-coast ports</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="lead-h"
        className="content-section surface-section"
      >
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="lead-h">Leadership</h2>
            <p>
              Long industry experience, with hands-on management of every lane.
            </p>
          </div>
          <div className="lead-grid">
            <article className="lead-card" data-reveal>
              <span className="lead-mono" aria-hidden="true">
                MS
              </span>
              <div>
                <h3>Mandeep Singal</h3>
                <p className="leader-role">Managing Director and founder</p>
                <p>
                  Brings 30 years of express and freight experience. Sets the
                  company&apos;s direction, builds its air, postal and express
                  carrier partnerships, and leads expansion into new overseas
                  markets.
                </p>
              </div>
            </article>
            <article className="lead-card" data-reveal>
              <span className="lead-mono" aria-hidden="true">
                CS
              </span>
              <div>
                <h3>Chirag Singal</h3>
                <p className="leader-role">Director</p>
                <p>
                  A decade in logistics, focused on sales growth, pricing and
                  the import business. Keeps rates competitive, billing accurate
                  and the team aligned with what clients need.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="reach-h"
        className="content-section dark-section about-reach"
      >
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="reach-h">Global reach</h2>
            <p>
              Exports from India to five major markets, plus an imports lane
              from Korea.
            </p>
          </div>
          <div className="reach-grid">
            <div data-reveal>
              <b>UK</b>
              <span>United Kingdom</span>
            </div>
            <div data-reveal>
              <b>EU</b>
              <span>Europe</span>
            </div>
            <div data-reveal>
              <b>US</b>
              <span>United States</span>
            </div>
            <div data-reveal>
              <b>CA</b>
              <span>Canada</span>
            </div>
            <div data-reveal>
              <b>AU</b>
              <span>Australia</span>
            </div>
            <div data-reveal>
              <b>KR</b>
              <span>Korea, imports</span>
            </div>
          </div>
          <div className="hubs">
            <h3>India hubs</h3>
            <ul>
              <li>
                <b>Delhi</b> (head office)
              </li>
              <li>
                <b>Ahmedabad</b>
              </li>
              <li>
                <b>Mumbai</b>
              </li>
              <li>
                <b>Ludhiana</b>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="believe-h"
        className="content-section about-values-section"
      >
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="believe-h">What we believe</h2>
          </div>
          <div className="values">
            <div data-reveal>
              <h3>Route over brand</h3>
              <p>
                No carrier gets every parcel. Each shipment goes where it costs
                least and arrives as promised.
              </p>
            </div>
            <div data-reveal>
              <h3>Compliant clearance</h3>
              <p>
                A shipment is only as good as its paperwork. We check before we
                move.
              </p>
            </div>
            <div data-reveal>
              <h3>Fair, clear pricing</h3>
              <p>
                Starting rates published, volumetric weight shown, no fees after
                pickup.
              </p>
            </div>
            <div data-reveal>
              <h3>Long-term relationships</h3>
              <p>
                A named desk on WhatsApp and phone, with escalation to the
                directors.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-content">
          <div>
            <h2>Talk to the team behind M5C.</h2>
            <p>
              Exporters in Delhi NCR are welcome at our Dwarka facility. Book a
              visit or a call with the desk.
            </p>
          </div>
          <div className="button-row">
            <Link href="/contact" className="button button-light">
              Contact the desk
            </Link>
            <a {...waProps} className="button button-on-dark">
              {siteConfig.whatsappNumber
                ? "WhatsApp the desk"
                : "Email the desk"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
