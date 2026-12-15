import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";

export function AboutView() {
  return (
    <main id="main" className="about-page">
      <HomeMotion />
      <section className="page-hero">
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
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect x="0" y="150" width="320" height="30" fill="#E6E6E6" />
                  <path
                    d="M20 150 C 110 40, 210 30, 300 70"
                    fill="none"
                    stroke="#E92147"
                    strokeWidth="3"
                    strokeDasharray="3 8"
                    strokeLinecap="round"
                  />
                  <g transform="translate(150 46) rotate(-10)">
                    <path
                      d="M0 18 L96 12 Q112 12 112 20 Q112 28 96 28 L0 24Z"
                      fill="#1D1D1D"
                    />
                    <path d="M48 16 L70 -16 L82 -16 L72 16Z" fill="#E92147" />
                    <path d="M48 26 L70 58 L82 58 L72 26Z" fill="#E92147" />
                    <path d="M2 18 L-10 0 L4 0 L16 18Z" fill="#E92147" />
                  </g>
                  <rect x="40" y="112" width="70" height="38" fill="#E3A649" />
                  <rect x="58" y="112" width="10" height="38" fill="#B8781F" />
                  <rect x="34" y="150" width="82" height="7" fill="#1D1D1D" />
                </svg>
              </div>
              <div className="ops-cap">
                <h3>Air freight</h3>
                <p>Air cargo from IGI Delhi, booked and cleared by one desk</p>
              </div>
            </Link>
            <Link href="/warehousing-returns" className="ops-tile" data-reveal>
              <div className="card-media">
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect x="0" y="150" width="320" height="30" fill="#E6E6E6" />
                  <path d="M50 70 L130 30 L210 70 V150 H50Z" fill="#1D1D1D" />
                  <rect x="74" y="88" width="112" height="62" fill="#FFFFFF" />
                  <g fill="#E3A649">
                    <rect x="82" y="124" width="24" height="22" />
                    <rect x="110" y="124" width="24" height="22" />
                    <rect x="138" y="124" width="24" height="22" />
                    <rect x="96" y="98" width="24" height="22" />
                    <rect x="124" y="98" width="24" height="22" />
                  </g>
                  <circle
                    cx="256"
                    cy="86"
                    r="34"
                    fill="#FFFFFF"
                    stroke="#E92147"
                    strokeWidth="4"
                  />
                  <path
                    d="M270 76a16 16 0 1 0 2 16"
                    fill="none"
                    stroke="#E92147"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M262 70l10 6-8 8"
                    fill="none"
                    stroke="#E92147"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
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
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect
                    x="96"
                    y="18"
                    width="128"
                    height="150"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#E6E6E6"
                    strokeWidth="2"
                  />
                  <rect
                    x="114"
                    y="38"
                    width="70"
                    height="9"
                    rx="4"
                    fill="#1D1D1D"
                  />
                  <g stroke="#BDBDBD" strokeWidth="6" strokeLinecap="round">
                    <path d="M136 66h68M136 84h60M136 102h68" />
                  </g>
                  <g
                    fill="none"
                    stroke="#E92147"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M114 66l5 5 8-9M114 84l5 5 8-9M114 102l5 5 8-9" />
                  </g>
                  <g transform="rotate(-12 222 138)">
                    <rect
                      x="176"
                      y="118"
                      width="92"
                      height="38"
                      rx="6"
                      fill="none"
                      stroke="#E92147"
                      strokeWidth="4"
                    />
                    <text
                      x="222"
                      y="143"
                      textAnchor="middle"
                      fontFamily="Sansation,Lato,sans-serif"
                      fontWeight="700"
                      fontSize="16"
                      fill="#E92147"
                    >
                      CLEARED
                    </text>
                  </g>
                </svg>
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
                <svg
                  viewBox="0 0 320 180"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="320" height="180" fill="#F4F4F4" />
                  <rect y="132" width="320" height="48" fill="#F9D3DB" />
                  <path
                    d="M0 134 Q 20 126 40 134 T 80 134 T 120 134 T 160 134 T 200 134 T 240 134 T 280 134 T 320 134"
                    fill="none"
                    stroke="#E92147"
                    strokeWidth="2"
                    strokeOpacity=".5"
                  />
                  <path d="M50 96 H272 L252 138 H70Z" fill="#1D1D1D" />
                  <rect x="80" y="62" width="52" height="34" fill="#E92147" />
                  <rect x="136" y="62" width="52" height="34" fill="#BDBDBD" />
                  <rect x="192" y="62" width="52" height="34" fill="#E92147" />
                  <rect
                    x="108"
                    y="30"
                    width="52"
                    height="32"
                    fill="#1D1D1D"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <rect x="164" y="30" width="52" height="32" fill="#E92147" />
                  <rect x="250" y="44" width="16" height="52" fill="#BDBDBD" />
                </svg>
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
