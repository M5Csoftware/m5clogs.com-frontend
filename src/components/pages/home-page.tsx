import Link from "next/link";
import { TrackForm } from "@/components/forms/track-form";
import { HeroScene } from "./hero-scene";
import { cardArt, type CardArtKey } from "./card-art";
import { HomeMotion } from "./motion";

const services: {
  title: string;
  body: string;
  href: string;
  art: CardArtKey;
  cta?: boolean;
}[] = [
  {
    title: "E-commerce delivery",
    body: "Postal and express shipping for Shopify, Etsy and Amazon orders, with the route chosen per parcel.",
    href: "/ecommerce-export-shipping",
    art: "ecom",
  },
  {
    title: "Express delivery",
    body: "Time-sensitive parcels and documents through major express networks, door to door.",
    href: "/express-delivery",
    art: "express",
  },
  {
    title: "Air freight",
    body: "Air cargo from IGI Delhi, with export customs and airline booking handled by one desk.",
    href: "/air-freight",
    art: "air",
  },
  {
    title: "Sea freight",
    body: "Full and shared containers (FCL and LCL) from Delhi NCR via ICD and west-coast ports.",
    href: "/sea-freight",
    art: "sea",
  },
  {
    title: "Overseas warehousing and returns",
    body: "Stock closer to your buyers, Amazon FBA prep, and returns brought home in one shipment.",
    href: "/warehousing-returns",
    art: "warehouse",
  },
  {
    title: "Export advisory and customs",
    body: "The right route, HS code and paperwork before pickup, so nothing sits at customs.",
    href: "/customs-export-advisory",
    art: "advisory",
  },
  {
    title: "Personal baggage",
    body: "Send your belongings abroad for study, work or a move, packed, cleared and delivered.",
    href: "/personal-baggage",
    art: "baggage",
  },
  {
    title: "Not sure which service fits?",
    body: "Tell us what you are sending and where. The export desk will pick the route.",
    href: "/get-a-quote",
    art: "help",
    cta: true,
  },
];

const compare = [
  [
    "Route choice",
    "Express only, even for a 300 g parcel",
    "India Post, express or freight, chosen per shipment",
  ],
  [
    "Customs paperwork",
    "You decide gift vs commercial vs CSB-V",
    "Our desk decides with you before pickup",
  ],
  [
    "Export incentives",
    "Left unclaimed on small shipments",
    "Postal and CSB routes filed so eligible incentives can be claimed",
  ],
  [
    "When something breaks",
    "Support ticket and a chatbot",
    "A named desk on WhatsApp and phone",
  ],
];

const steps: [string, string][] = [
  [
    "Pickup",
    "We collect from your warehouse or shop across Delhi NCR, or you drop at our Dwarka hub.",
  ],
  [
    "Weigh and consolidate",
    "Parcels are weighed, measured and grouped by route, so you pay for actual weight, not guesses.",
  ],
  [
    "Customs clearance",
    "Our export desk files your documents, checks HS codes and invoices, and clears export customs.",
  ],
  [
    "Global last mile",
    "India Post, partner express networks or freight carriers deliver, with one tracking link.",
  ],
];

const trust: { art: CardArtKey; title: string; body: string }[] = [
  {
    art: "shield",
    title: "Customs know-how you can see",
    body: "Our desk works daily with ICEGATE filings, DGFT rules, CSB-V and postal electronic declarations, so your shipping bill is right the first time.",
  },
  {
    art: "price",
    title: "Prices you can check",
    body: "Published starting rates, volumetric weight shown on every quote, and no handling fees added after pickup.",
  },
  {
    art: "desk",
    title: "A desk that picks up",
    body: "A dedicated export desk on phone and WhatsApp, with a named account manager once you ship regularly.",
  },
];

const faqs = [
  {
    question:
      "What is the cheapest way to ship an international parcel from India?",
    answer:
      "For parcels under 2 kg, India Post's international services are usually the cheapest; express costs more but is faster and better tracked. M5C compares both on every quote and books whichever fits your price and delivery promise.",
  },
  {
    question: "What documents do I need to start exporting with M5C?",
    answer:
      "You need an IEC, GST registration, and your AD code registered with customs, plus invoices for each shipment. Individuals sending personal or gift shipments need only ID and address proof.",
  },
  {
    question: "How is volumetric weight calculated?",
    answer:
      "Length × width × height in cm, divided by 5,000 for most express carriers. You pay the higher of actual or volumetric weight.",
  },
  {
    question: "Do you pick up outside Delhi NCR?",
    answer:
      "Yes. M5C collects directly across Delhi NCR and through partners in other cities, and you can also send to the Dwarka hub.",
  },
];

const destinations = [
  "United States",
  "United Kingdom",
  "UAE",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Saudi Arabia",
  "Singapore",
  "Japan",
  "South Korea",
  "Netherlands",
  "Italy",
  "New Zealand",
  "Malaysia",
  "Spain",
];

export function HomePage() {
  return (
    <main id="main">
      <HomeMotion />

      {/* ---------- Hero with animated scene ---------- */}
      <section className="home-hero" aria-labelledby="home-h1">
        <HeroScene />
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              Export desk for Indian brands, built on 30+ years in express and
              freight
            </p>
            <h1 id="home-h1">Export smarter, not just faster.</h1>
            <p className="hero-lead">
              Postal, express, air and sea freight under one roof. Our export
              desk picks the cheapest compliant route for every shipment and
              clears customs before it becomes a problem.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/get-a-quote">
                Get instant freight quote
              </Link>
              {/* <Link
                className="button button-outline button-on-dark"
                href="/customs-export-advisory"
              >
                Book a free export health check
              </Link> */}
            </div>
            <p className="hero-note">
              Rates and transit times are confirmed by the export desk.
            </p>
            <TrackForm />
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="live-card">
              <div className="lc-top">
                <span className="lc-dot" />
                Example shipment, live tracking
              </div>
              <div className="lc-route">
                <b>DEL</b>
                <span className="lc-line">
                  <span className="lc-plane">&#9992;</span>
                </span>
                <b>JFK</b>
              </div>
              <div className="lc-meta">
                <span>AWB M5C 2048 7731</span>
                <span>Express · 2.4 kg</span>
              </div>
              <ol className="lc-steps">
                <li className="done">Picked up, Dwarka hub</li>
                <li className="done">Export cleared</li>
                <li className="now">In transit to New York</li>
                <li>Delivered</li>
              </ol>
              <div className="lc-mini">
                <span>Sea · LCL</span>
                <b>Nhava Sheva → Rotterdam</b>
                <span className="lc-bar">
                  <i />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="home-stats" role="list">
            <div role="listitem">
              <strong data-countup>30+ yrs</strong>
              <span>leadership in express and freight</span>
            </div>
            <div role="listitem">
              <strong data-countup>2M+</strong>
              <span>shipments every month*</span>
            </div>
            <div role="listitem">
              <strong data-countup>4,100+</strong>
              <span>active Indian exporters*</span>
            </div>
            <div role="listitem">
              <strong>200+</strong>
              <span>countries via postal and carrier tie-ups*</span>
            </div>
          </div>
          {/* <p className="fine-print">
            *Figures are supplied by M5C and should be confirmed before
            publication.
          </p> */}
        </div>
      </section>

      {/* <section className="proof-strip">
        <div className="container proof-content">
          <span>We ship orders from</span>
          <strong>Shopify</strong>
          <strong>Etsy</strong>
          <strong>Amazon Global Selling</strong>
          <strong>eBay</strong>
          <strong>WooCommerce</strong>
        </div>
      </section> */}

      {/* ---------- Destinations marquee ---------- */}
      <div className="marquee" aria-label="Popular destinations from India">
        <div className="mq-track">
          {[0, 1].map((copy) => (
            <div className="mq-set" key={copy} aria-hidden={copy === 1}>
              {destinations.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Services ---------- */}
      <section
        className="content-section"
        id="services"
        aria-labelledby="svc-h"
      >
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2 id="svc-h">Our services</h2>
            <p>
              Export shipping and logistics from India, from a single parcel to
              a full container.
            </p>
          </header>
          <div className="svc-grid">
            {services.map((s) => (
              <Link
                className={"svc-card" + (s.cta ? " svc-cta" : "")}
                href={s.href}
                key={s.href}
                data-reveal
              >
                <div className="card-media">{cardArt[s.art]}</div>
                <div className="svc-body">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="svc-more">
                    {s.cta ? "Get a quote" : "Explore " + s.title.toLowerCase()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="home-extra-links">
            <span>Also available:</span>
            <Link href="/know-your-customer">KYC guide</Link>
            <Link href="/metric-conversion">Shipping calculators</Link>
            <Link href="/currency-calculator">Currency calculator</Link>
          </div>
        </div>
      </section>

      {/* ---------- Comparison ---------- */}
      <section
        className="content-section surface-section"
        aria-labelledby="adv-h"
      >
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2 id="adv-h">Why one booking beats three couriers</h2>
            <p>
              Most shipping apps sell you one route. We choose between all of
              them, per shipment.
            </p>
          </header>
          <div className="table-scroll compare-wrap" data-reveal>
            <table className="data-table compare">
              <thead>
                <tr>
                  <th scope="col">What matters</th>
                  <th scope="col">Typical courier aggregator</th>
                  <th scope="col" className="us">
                    M5C Logistics
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([what, them, us]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td className="them">{them}</td>
                    <td className="us">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="compare-cta">
            <Link className="button button-outline" href="/get-a-quote">
              Compare my routes
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="content-section" aria-labelledby="how-h">
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2 id="how-h">From your door to your buyer’s, in four steps</h2>
          </header>
          <ol className="steps-grid steps-line" data-steps>
            {steps.map(([title, body], index) => (
              <li className="step-card" key={title}>
                <span className="step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <p className="steps-note">
            Shipping gemstones, Ayurveda, food or batteries?{" "}
            <Link href="/contact">Ask the desk first.</Link>
          </p>
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section
        className="content-section surface-section"
        aria-labelledby="trust-h"
      >
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2 id="trust-h">Built to pass customs, not just to ship</h2>
          </header>
          <div className="cards-grid columns-3">
            {trust.map((t) => (
              <article
                className="content-card media-card"
                key={t.title}
                data-reveal
              >
                <div className="card-media">{cardArt[t.art]}</div>
                <div className="mc-body">
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Dark questions panel ---------- */}
      <section className="content-section dark-section">
        <div className="container split-layout">
          <div data-reveal>
            <p className="eyebrow eyebrow-light">A customs-first approach</p>
            <h2>Every shipment is different. The route should be too.</h2>
            <p>
              Goods, destination rules, weight and delivery expectations all
              affect the best way to ship. Talk to the export desk before
              dispatch if you are unsure.
            </p>
            <Link
              className="button button-primary"
              href="/customs-export-advisory"
            >
              Explore export advisory
            </Link>
          </div>
          <div className="trust-panel" data-reveal>
            <h3>Questions before you ship?</h3>
            <p>Start with the practical tools or ask the team directly.</p>
            <ul>
              <li>
                <Link href="/know-your-customer">KYC requirements</Link>
              </li>
              <li>
                <Link href="/metric-conversion">Metric conversion</Link>
              </li>
              <li>
                <Link href="/currency-calculator">Currency calculator</Link>
              </li>
              <li>
                <Link href="/raise-a-ticket">Shipment support</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="content-section" aria-labelledby="faq-h">
        <div className="container narrow-container">
          <header className="section-heading" data-reveal>
            <h2 id="faq-h">Questions exporters ask us</h2>
          </header>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <details key={faq.question} open={i === 0} data-reveal>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="cta-section" aria-labelledby="cta-h">
        <div className="container cta-content">
          <div>
            <h2 id="cta-h">
              Not sure which route is right? Ask the people who’ve shipped it
              for 30+ years.
            </h2>
            <p>
              Book a free 15-minute export health check. We’ll review your
              products, lanes and paperwork, and tell you where you’re
              overpaying.
            </p>
          </div>
          <div className="button-row">
            <Link className="button cta-dark" href="/customs-export-advisory">
              Book my free health check
            </Link>
            <Link className="button button-on-dark" href="/contact">
              Talk to the export desk
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
