import Link from "next/link";
import { TrackForm } from "@/components/forms/track-form";

const services = [
  {
    title: "E-commerce delivery",
    body: "Postal and express shipping for online orders, with customs filing and tracking.",
    href: "/ecommerce-export-shipping",
    tag: "Online sellers",
  },
  {
    title: "Express delivery",
    body: "Time-sensitive parcels and documents sent door to door.",
    href: "/express-delivery",
    tag: "Urgent shipments",
  },
  {
    title: "Air freight",
    body: "Air cargo from IGI Delhi, booked and cleared by one freight desk.",
    href: "/air-freight",
    tag: "45 kg to tonnes",
  },
  {
    title: "Sea freight",
    body: "FCL and LCL options from Delhi NCR via ICD and west-coast ports.",
    href: "/sea-freight",
    tag: "LCL and FCL",
  },
  {
    title: "Warehousing and returns",
    body: "Overseas storage, fulfilment preparation and returns consolidation.",
    href: "/warehousing-returns",
    tag: "Beyond delivery",
  },
  {
    title: "Customs and export advisory",
    body: "Document review, route selection and export compliance support.",
    href: "/customs-export-advisory",
    tag: "Export desk",
  },
];

const faqs = [
  {
    question: "What is the cheapest way to ship an international parcel from India?",
    answer:
      "For parcels under 2 kg, postal services can be lower cost; express may be faster and offer different tracking. M5C can compare routes for your destination and shipment.",
  },
  {
    question: "What documents do I need to start exporting with M5C?",
    answer:
      "Commercial shipments may require an IEC, GST registration and AD code registration, plus shipment invoices. The exact list depends on the route and goods.",
  },
  {
    question: "How is volumetric weight calculated?",
    answer:
      "For many parcel services, length × width × height in cm divided by 5,000. The chargeable weight is usually the higher of actual and volumetric weight.",
  },
  {
    question: "Do you pick up outside Delhi NCR?",
    answer:
      "The source HTML says M5C collects across Delhi NCR and works with partners in other cities. Confirm current pickup coverage with the export desk.",
  },
];

export function HomePage() {
  return (
    <main id="main">
      <section className="home-hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              Export desk for Indian brands
            </p>
            <h1>Export smarter, not just faster.</h1>
            <p className="hero-lead">
              Postal, express, air and sea freight under one roof. Find the
              shipping route that fits your goods, delivery promise and
              paperwork.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/get-a-quote">
                Get an export quote
              </Link>
              <Link
                className="button button-outline button-on-dark"
                href="/customs-export-advisory"
              >
                Free export health check
              </Link>
            </div>
            <p className="hero-note">
              Rates and transit times are confirmed by the export desk.
            </p>
            <TrackForm />
          </div>
          <div aria-label="International shipment route" className="hero-art" role="img">
            <div className="route-card">
              <p className="route-status"><span /> Example shipment route</p>
              <div className="route-cities">
                <strong>DEL</strong>
                <span aria-hidden="true" className="route-dash">•••••••••✈••••••</span>
                <strong>JFK</strong>
              </div>
              <p className="route-caption">New Delhi → New York</p>
              <ol className="route-timeline">
                <li>Picked up at Dwarka hub</li>
                <li>Export documents checked</li>
                <li className="route-current">In transit to destination</li>
                <li>Delivered to receiver</li>
              </ol>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="home-stats">
            <div><strong>30+ yrs</strong><span>leadership experience</span></div>
            <div><strong>2M+</strong><span>shipments each month*</span></div>
            <div><strong>4,100+</strong><span>active exporters*</span></div>
            <div><strong>[200+]</strong><span>countries served*</span></div>
          </div>
          <p className="fine-print">
            *Figures and service coverage are supplied in the source HTML and
            should be confirmed before publication.
          </p>
        </div>
      </section>

      <section className="proof-strip">
        <div className="container proof-content">
          <span>We support sellers on</span>
          <strong>Shopify</strong><strong>Etsy</strong>
          <strong>Amazon Global Selling</strong><strong>eBay</strong>
          <strong>WooCommerce</strong>
        </div>
      </section>

      <section className="content-section" id="services">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">One export desk</p>
            <h2>Our services</h2>
            <p>
              Export shipping and logistics from India, from a single parcel to
              a full container.
            </p>
          </header>
          <div className="cards-grid columns-3">
            {services.map((service) => (
              <Link
                className="service-card"
                href={service.href}
                key={service.href}
              >
                <span className="service-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <span className="service-more">Explore service →</span>
              </Link>
            ))}
          </div>
          <div className="home-extra-links">
            <span>Also available:</span>
            <Link href="/personal-baggage">Personal baggage</Link>
            <Link href="/know-your-customer">KYC guide</Link>
            <Link href="/metric-conversion">Shipping calculators</Link>
          </div>
        </div>
      </section>

      <section className="content-section surface-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">Why one booking works</p>
            <h2>Less chasing. More clarity at every hand-off.</h2>
          </header>
          <div className="cards-grid columns-3">
            <article className="content-card">
              <h3>One accountable desk</h3>
              <p>Coordinate pickup, export documents and carrier booking with one team.</p>
            </article>
            <article className="content-card">
              <h3>Route matched to shipment</h3>
              <p>Compare postal, express, air and sea against your weight and delivery promise.</p>
            </article>
            <article className="content-card">
              <h3>Customs-first process</h3>
              <p>Check documents and goods before dispatch to reduce preventable holds.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>From your door to your buyer’s, in four steps.</h2>
          </header>
          <ol className="steps-grid">
            {[
              ["Pickup", "We collect from your premises or receive the shipment at the hub."],
              ["Weigh and consolidate", "Actual and volumetric weight are checked before booking."],
              ["Customs clearance", "Export documents are reviewed and filed for the selected route."],
              ["Global last mile", "The carrier delivers to the destination with shipment tracking."],
            ].map(([title, body], index) => (
              <li className="step-card" key={title}>
                <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="content-section dark-section">
        <div className="container split-layout">
          <div>
            <p className="eyebrow eyebrow-light">A customs-first approach</p>
            <h2>Every shipment is different. The route should be too.</h2>
            <p>
              Goods, destination rules, weight and delivery expectations all
              affect the best way to ship. Talk to the export desk before
              dispatch if you are unsure.
            </p>
            <Link className="button button-primary" href="/customs-export-advisory">
              Explore export advisory
            </Link>
          </div>
          <div className="trust-panel">
            <h3>Questions before you ship?</h3>
            <p>Start with the practical tools or ask the team directly.</p>
            <ul>
              <li><Link href="/know-your-customer">KYC requirements</Link></li>
              <li><Link href="/metric-conversion">Metric conversion</Link></li>
              <li><Link href="/currency-calculator">Currency calculator</Link></li>
              <li><Link href="/raise-a-ticket">Shipment support</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section surface-section">
        <div className="container narrow-container">
          <header className="section-heading">
            <p className="eyebrow">Frequently asked questions</p>
            <h2>Shipping from India: the basics</h2>
          </header>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <div>
            <p className="eyebrow eyebrow-light">M5C Logistics</p>
            <h2>Not sure which route is right?</h2>
            <p>
              Tell us what you are shipping and where it is going. The export
              desk can help you compare your options.
            </p>
          </div>
          <Link className="button button-light" href="/get-a-quote">
            Get a quote
          </Link>
        </div>
      </section>
    </main>
  );
}
