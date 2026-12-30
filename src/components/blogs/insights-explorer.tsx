"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BLOG_CATEGORIES,
  getBlogCategoryLabel,
  type BlogPost,
} from "@/lib/blogs";

export function InsightsExplorer({
  initialCategory = "all",
  liveBlogs,
}: {
  initialCategory?: string;
  liveBlogs: BlogPost[];
}) {
  const router = useRouter();
  const [cat, setCat] = useState(
    initialCategory &&
      (initialCategory === "all" ||
        BLOG_CATEGORIES.some((c) => c.id === initialCategory))
      ? initialCategory
      : "all",
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return liveBlogs.filter(
      (b) =>
        (cat === "all" || b.category === cat) &&
        (!q ||
          `${b.title} ${b.description} ${b.tag}`.toLowerCase().includes(q)),
    );
  }, [liveBlogs, cat, query]);

  const selectCategory = (nextCat: string) => {
    setCat(nextCat);
    const nextUrl =
      nextCat === "all" ? "/insights" : `/insights?category=${nextCat}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <>
      <div className="blog-bfilter">
        <div className="blog-chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            aria-pressed={cat === "all"}
            onClick={() => selectCategory("all")}
          >
            All
          </button>
          {BLOG_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => selectCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="blog-bsearch">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <label className="sr-only" htmlFor="bq">
            Search articles
          </label>
          <input
            id="bq"
            type="search"
            placeholder="Search articles"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <p className="blog-count" id="bcount" aria-live="polite">
        {filtered.length} article{filtered.length === 1 ? "" : "s"}
        {cat !== "all" ? ` in ${getBlogCategoryLabel(cat)}` : ""}
      </p>

      <div className="blog-posts" id="bgrid">
        {filtered.length > 0 ? (
          filtered.map((blog) => (
            <Link
              key={blog._id || blog.id || blog.slug}
              className="blog-post"
              href={`/insights/${blog.slug}`}
            >
              <div className="cv">
                {blog.previewImage || blog.bannerImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={blog.previewImage || blog.bannerImage}
                    alt={
                      blog.previewImageAlt || blog.bannerImageAlt || blog.title
                    }
                  />
                ) : (
                  <div className="blog-cv-fallback">{blog.icon || "✈️"}</div>
                )}
              </div>
              <div className="blog-meta">
                <span className="blog-ctag">
                  {blog.tag || getBlogCategoryLabel(blog.category)}
                </span>
                {blog.publishedDate ? <span>{blog.publishedDate}</span> : null}
                {blog.readTime ? <span>{blog.readTime} read</span> : null}
              </div>
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>
              <span className="blog-tl">
                Read article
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
            </Link>
          ))
        ) : (
          <div className="blog-empty">
            {liveBlogs.length === 0 ? (
              <>
                <h3>No articles published yet</h3>
                <p>
                  We are preparing export guides, customs updates, and shipping
                  insights. Check back soon.
                </p>
                <Link className="button button-primary blog-btn-sm" href="/get-a-quote">
                  Get a shipping quote
                </Link>
              </>
            ) : (
              <>
                <h3>No matching articles</h3>
                <p>Try clearing your filters or searching for another topic.</p>
                <button
                  type="button"
                  className="button button-outline blog-btn-sm"
                  onClick={() => {
                    setQuery("");
                    selectCategory("all");
                  }}
                >
                  Clear filters
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
