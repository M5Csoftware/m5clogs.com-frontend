import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ShareBar,
  TableOfContents,
  type TocHeading,
} from "@/components/blogs/post-interactive";
import "@/components/blogs/blogs.css";
import {
  countWords,
  fetchLiveBlogBySlug,
  fetchLiveBlogs,
  renderBlogBlocksToHtml,
} from "@/lib/liveBlogs";

const SITE_URL = "https://m5clogs.com";

function addHeadingIds(html: string): {
  htmlWithIds: string;
  headings: TocHeading[];
} {
  const headings: TocHeading[] = [];
  let index = 0;
  const htmlWithIds = html.replace(/<h2>(.*?)<\/h2>/gi, (_match, inner) => {
    index += 1;
    const text = String(inner)
      .replace(/<[^>]+>/g, "")
      .trim();
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 36);
    const id = `s${index}-${slug}`;
    headings.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { htmlWithIds, headings };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const live = await fetchLiveBlogBySlug(slug);
  if (!live) return { title: "Article not found" };
  return {
    title: live.metaTitle || live.title,
    description: live.metaDescription || live.description,
    alternates: { canonical: `/insights/${live.slug}` },
    openGraph: {
      title: live.metaTitle || live.title,
      description: live.metaDescription || live.description,
      images:
        live.previewImage || live.bannerImage
          ? [{ url: live.previewImage || live.bannerImage || "" }]
          : undefined,
    },
  };
}

async function InsightPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const live = await fetchLiveBlogBySlug(slug);

  if (!live) notFound();

  const rawHtml = renderBlogBlocksToHtml(live.content || []);
  const { htmlWithIds, headings } = addHeadingIds(rawHtml);
  const allLive = await fetchLiveBlogs();
  const relatedLive = allLive.filter((b) => b.slug !== live.slug).slice(0, 3);
  const coverSrc = live.previewImage || live.bannerImage;
  const url = `${SITE_URL}/insights/${live.slug}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: live.title,
    description: live.metaDescription || live.description,
    datePublished: live.publishedDate,
    dateModified: live.publishedDate,
    image: coverSrc || undefined,
    author: {
      "@type": "Organization",
      name: live.author?.name || "M5C Logistics",
    },
    publisher: { "@type": "Organization", name: "M5C Logistics" },
    mainEntityOfPage: url,
    articleSection: live.tag,
    wordCount: countWords(rawHtml),
    inLanguage: "en-IN",
  };

  return (
    <>
      <section
        className="blog-ahead"
        style={
          live.bannerImage
            ? {
                backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.96) 45%, rgba(255,255,255,0.75)), url("${live.bannerImage}")`,
                backgroundSize: "cover",
                backgroundPosition: "center right",
              }
            : undefined
        }
      >
        <div className="container">
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/insights">Insights</Link>
            <span className="sep">/</span>
            <Link href={`/insights?category=${live.category}`}>
              {live.tag}
            </Link>
            <span className="sep">/</span>
            <span>
              {live.title.length > 36
                ? `${live.title.slice(0, 36)}…`
                : live.title}
            </span>
          </nav>
          <Link
            className="blog-ctag"
            href={`/insights?category=${live.category}`}
          >
            {live.tag}
          </Link>
          <h1>{live.title}</h1>
          <p className="blog-lead">{live.description}</p>
          <div className="blog-meta">
            <span>By {live.author?.name || "M5C Logistics Team"}</span>
            {live.publishedDate ? <span>{live.publishedDate}</span> : null}
            {live.readTime ? <span>{live.readTime} read</span> : null}
          </div>
        </div>
      </section>

      <section className="blog-section">
        <div className="container blog-abody">
          <article>
            {coverSrc ? (
              <div className="blog-cover-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverSrc}
                  alt={
                    live.previewImageAlt || live.bannerImageAlt || live.title
                  }
                />
              </div>
            ) : null}

            <div
              className="blog-prose"
              dangerouslySetInnerHTML={{ __html: htmlWithIds }}
            />

            <ShareBar url={url} title={live.title} />
          </article>

          <aside className="blog-aside">
            {headings.length > 0 ? (
              <TableOfContents headings={headings} />
            ) : null}
            <div className="blog-aside-box">
              <h3>Talk to our export desk</h3>
              <p>
                Need help with customs, express parcels, air cargo, or sea
                freight from India?
              </p>
              <Link
                className="button button-primary blog-btn-sm"
                href="/get-a-quote"
              >
                Get a quote
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {relatedLive.length > 0 ? (
        <section className="blog-section-muted">
          <div className="container">
            <h2 style={{ marginBottom: "20px" }}>More insights</h2>
            <div className="blog-posts">
              {relatedLive.map((b) => (
                <Link
                  key={b._id || b.id || b.slug}
                  className="blog-post"
                  href={`/insights/${b.slug}`}
                >
                  <div className="cv">
                    {b.previewImage || b.bannerImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={b.previewImage || b.bannerImage}
                        alt={b.previewImageAlt || b.title}
                      />
                    ) : (
                      <div className="blog-cv-fallback">{b.icon || "✈️"}</div>
                    )}
                  </div>
                  <div className="blog-meta">
                    <span className="blog-ctag">{b.tag}</span>
                    {b.publishedDate ? <span>{b.publishedDate}</span> : null}
                  </div>
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </>
  );
}

export default function InsightPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main id="main">
      <Suspense
        fallback={
          <section className="blog-ahead">
            <div className="container">
              <p className="blog-count">Loading article...</p>
            </div>
          </section>
        }
      >
        <InsightPostContent params={params} />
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
