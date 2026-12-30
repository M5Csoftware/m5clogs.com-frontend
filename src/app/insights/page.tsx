import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InsightsExplorer } from "@/components/blogs/insights-explorer";
import "@/components/blogs/blogs.css";
import { getBlogCategoryLabel } from "@/lib/blogs";
import { fetchLiveBlogs } from "@/lib/liveBlogs";

const SITE_URL = "https://m5clogs.com";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  if (sp.category) {
    const label = getBlogCategoryLabel(sp.category);
    return {
      title: `${label} | Insights`,
      description: `Articles on ${label.toLowerCase()} for exporters and businesses shipping from India.`,
      alternates: { canonical: `/insights?category=${sp.category}` },
    };
  }
  return {
    title: "Insights: Export Shipping & Logistics Guides",
    description:
      "Articles, guides, and customs updates for businesses shipping from India worldwide.",
    alternates: { canonical: "/insights" },
  };
}

async function InsightsContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const initialCategory = sp.category || "all";
  const liveBlogs = await fetchLiveBlogs();

  const featLive =
    liveBlogs.length > 0
      ? liveBlogs.find((b) => b.featured) || liveBlogs[0]
      : null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "M5C Logistics Insights",
    url: `${SITE_URL}/insights`,
    blogPost: liveBlogs.map((b) => ({
      "@type": "BlogPosting",
      headline: b.title,
      datePublished: b.publishedDate,
      url: `${SITE_URL}/insights/${b.slug}`,
    })),
  };

  return (
    <>
      <section className="blog-section">
        <div className="container">
          {featLive ? (
            <Link
              className="blog-featured"
              href={`/insights/${featLive.slug}`}
            >
              <div className="cv">
                {featLive.previewImage || featLive.bannerImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={featLive.previewImage || featLive.bannerImage}
                    alt={
                      featLive.previewImageAlt ||
                      featLive.bannerImageAlt ||
                      featLive.title
                    }
                  />
                ) : (
                  <div className="blog-cv-fallback">
                    {featLive.icon || "✈️"}
                  </div>
                )}
              </div>
              <div>
                <div className="blog-meta">
                  <span className="blog-ctag">{featLive.tag}</span>
                  <span>Featured</span>
                  {featLive.publishedDate ? (
                    <span>{featLive.publishedDate}</span>
                  ) : null}
                  {featLive.readTime ? (
                    <span>{featLive.readTime} read</span>
                  ) : null}
                </div>
                <h2>{featLive.title}</h2>
                <p className="blog-lead">{featLive.description}</p>
                <span className="blog-tl">
                  Read the article
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ) : null}

          <InsightsExplorer
            initialCategory={initialCategory}
            liveBlogs={liveBlogs}
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </>
  );
}

export default function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <main id="main">
      <section className="blog-phero">
        <div className="container blog-phero-in">
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span>Insights</span>
          </nav>
          <h1>
            Insights for <em>global</em> exporters
          </h1>
          <p className="blog-lead">
            Practical guides, customs updates, and shipping insights from the
            M5C Logistics team.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <section className="blog-section">
            <div className="container">
              <p className="blog-count">Loading articles...</p>
            </div>
          </section>
        }
      >
        <InsightsContent searchParams={searchParams} />
      </Suspense>

      <section className="blog-cta-band">
        <div className="container blog-cta-band-in">
          <div>
            <h2>Ready to ship internationally?</h2>
            <p>
              Postal, express, air and sea freight from India, with customs
              handled by our New Delhi export desk.
            </p>
          </div>
          <Link className="button button-primary" href="/get-a-quote">
            Get a quote
          </Link>
        </div>
      </section>
    </main>
  );
}
