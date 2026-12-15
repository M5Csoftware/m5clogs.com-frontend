import Link from "next/link";
import type { Route } from "next";
import {
  CurrencyCalculator,
  MetricCalculator,
} from "@/components/forms/calculators";
import { LeadForm } from "@/components/forms/lead-form";
import { QuoteForm } from "@/components/forms/quote-form";
import { SupportTicketForm } from "@/components/forms/support-ticket-form";
import { TrackForm } from "@/components/forms/track-form";
import type { PageSection, SitePage } from "@/lib/page-content";
import { sitePages, type SitePageSlug } from "@/lib/page-content";
import { HomeMotion } from "./motion";

function PageSectionView({
  section,
  slug,
}: {
  section: PageSection;
  slug: SitePageSlug;
}) {
  if (section.kind === "stats") {
    return (
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {section.items.map((item) => (
              <div className="stat-card" key={item.label} data-reveal>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "cards") {
    return (
      <section className="content-section">
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2>{section.title}</h2>
            {section.intro && <p>{section.intro}</p>}
          </header>
          <div className={`cards-grid columns-${section.columns ?? 3}`}>
            {section.cards.map((card) => (
              <article className="content-card" key={card.title} data-reveal>
                <span aria-hidden="true" className="card-accent" />
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "steps") {
    return (
      <section className="content-section surface-section">
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2>{section.title}</h2>
          </header>
          <ol className="steps-grid steps-line" data-steps>
            {section.items.map((item, index) => (
              <li className="step-card" key={item.title}>
                <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (section.kind === "table") {
    return (
      <section className="content-section">
        <div className="container">
          <header className="section-heading" data-reveal>
            <h2>{section.title}</h2>
          </header>
          <div className="table-scroll" data-reveal>
            <table className="data-table">
              <thead>
                <tr>
                  {section.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, rowIndex) => (
                  <tr key={`${rowIndex}-${row[0]}`}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th key={`${rowIndex}-${cell}`} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "faq") {
    return (
      <section className="content-section surface-section">
        <div className="container narrow-container">
          <header className="section-heading" data-reveal>
            <h2>{section.title}</h2>
          </header>
          <div className="faq-list">
            {section.items.map((item) => (
              <details key={item.title} data-reveal>
                <summary>{item.title}</summary>
                <p>{item.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "split") {
    return (
      <section
        className={`content-section ${section.tone === "paper" ? "surface-section" : ""} ${section.tone === "dark" ? "dark-section" : ""}`}
      >
        <div className="container split-layout">
          <div>
            <header className="section-heading" data-reveal>
              <h2>{section.title}</h2>
            </header>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="check-list">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
          {section.aside && (
            <aside className="content-card aside-card" data-reveal>
              <h3>{section.aside.title}</h3>
              <p>{section.aside.body}</p>
              {slug === "track" && (
                <div className="inline-links">
                  <a href="https://ecom.m5clogs.com/account/login" rel="noreferrer" target="_blank">
                    E-commerce login
                  </a>
                  <a href="https://portal.m5clogs.com/" rel="noreferrer" target="_blank">
                    Courier login
                  </a>
                </div>
              )}
              {slug === "personal-baggage" && (
                <Link href="/know-your-customer">See KYC requirements</Link>
              )}
              {slug === "track" && (
                <p className="small-note">
                  Need help? <Link href="/raise-a-ticket">Raise a ticket</Link>.
                </p>
              )}
            </aside>
          )}
        </div>
      </section>
    );
  }

  if (section.kind === "form") {
    return (
      <section className="content-section surface-section">
        <div className="container split-layout">
          <div>
            <header className="section-heading" data-reveal>
              <h2>{section.title}</h2>
              {section.intro && <p>{section.intro}</p>}
            </header>
            {section.form === "lead" && (
              <ul className="check-list">
                <li>Review whether your route fits the shipment</li>
                <li>Identify paperwork gaps before pickup</li>
                <li>Discuss packaging and chargeable weight</li>
              </ul>
            )}
          </div>
          <div>
            {section.form === "lead" && (
              <LeadForm kind={slug === "customs-export-advisory" ? "health-check" : "contact"} />
            )}
            {section.form === "quote" && <QuoteForm />}
            {section.form === "track" && <TrackForm />}
            {section.form === "ticket" && <SupportTicketForm />}
            {section.form === "metric" && <MetricCalculator />}
            {section.form === "currency" && <CurrencyCalculator />}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "prose") {
    return (
      <section className="content-section">
        <div className="container legal-copy">
          <header className="section-heading" data-reveal>
            <h2>{section.title}</h2>
            {section.intro && <p>{section.intro}</p>}
          </header>
          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.subsections?.map((subsection) => (
            <section className="legal-subsection" key={subsection.title}>
              <h3>{subsection.title}</h3>
              <p>{subsection.body}</p>
            </section>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="cta-section">
      <div className="container cta-content">
        <div>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </div>
        <Link
          className="button button-light"
          href={(section.href ?? "/get-a-quote") as Route}
        >
          {section.label ?? "Get a quote"}
        </Link>
      </div>
    </section>
  );
}

export function ContentPage({
  page,
  slug,
}: {
  page: SitePage;
  slug: SitePageSlug;
}) {
  const headingBySlug: Partial<Record<SitePageSlug, string>> = {
    contact: "Talk to the export desk",
    "get-a-quote": "Get your export rate",
    "know-your-customer": "Know your customer (KYC)",
    "metric-conversion": "Metric conversion",
    "currency-calculator": "Currency calculator",
    "raise-a-ticket": "Raise a ticket",
    "privacy-policy": "Privacy Policy",
    terms: "Terms and Conditions of Service",
    "refund-policy": "Cancellation and Refund Policy",
    track: "Track your shipment",
  };
  const introSentences = page.intro.split(/(?<=[.!?])\s+/);
  const heading = headingBySlug[slug] ?? introSentences[0];
  const pageLead = headingBySlug[slug]
    ? page.intro
    : introSentences.slice(1).join(" ");

  return (
    <main id="main">
      <HomeMotion />
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{page.eyebrow.split(" / ").at(-1)}</span>
          </nav>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{heading}</h1>
          {pageLead && <p className="page-lead">{pageLead}</p>}
          {slug !== "track" && slug !== "get-a-quote" && (
            <div className="button-row">
              <Link className="button button-primary" href="/get-a-quote">
                Get a quote
              </Link>
              <Link className="button button-outline button-on-dark" href="/contact">
                Talk to the export desk
              </Link>
            </div>
          )}
        </div>
      </section>
      {page.sections.map((section, index) => (
        <PageSectionView key={`${section.kind}-${index}`} section={section} slug={slug} />
      ))}
    </main>
  );
}

export function getPage(slug: string): SitePage | undefined {
  return sitePages[slug as SitePageSlug];
}
