"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = [
  "main section .sec-head",
  "main section .section-heading",
  "main section .card",
  "main section .svc-card",
  "main section .media-card",
  "main section .step-card",
  "main section .stat-card",
  "main section .about-stats > div",
  "main section .lead-card",
  "main section .values > div",
  "main section .blog-featured",
  "main section .blog-post",
  "main section .blog-callout",
  "main section .blog-figure",
  "main section .blog-split-img",
  "main section .blog-aside-box",
  "main section .blog-toc",
  "main section .form-card",
  "main section .split-layout > *",
  "main section .trio > *",
  "main section .quotes > *",
  "main section .pains > *",
  "main section .rates > *",
  "main section .feature",
  "main section .faq details",
  "main section .cta-content",
  "main section .blog-cta-band-in",
  "main [data-reveal]",
].join(", ");

/**
 * Global scroll-to-reveal observer across every route (skips /admin and
 * anything already visible above the fold so there is zero flash on load).
 */
export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("m5c-in");
          io.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" },
    );

    const frame = requestAnimationFrame(() => {
      const seen = new Set<HTMLElement>();
      let stagger = 0;

      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        if (el.closest(".admin-shell")) return;
        if (el.dataset.m5cRv === "1") return;
        // Skip elements already animated by HomeMotion
        if (el.classList.contains("reveal") || el.classList.contains("in")) {
          return;
        }
        // Skip anything already in the initial viewport so content loads instantly
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) return;

        seen.add(el);
        el.dataset.m5cRv = "1";
        el.classList.add("m5c-rv");
        el.style.transitionDelay = `${(stagger++ % 4) * 65}ms`;
        io.observe(el);
      });
    });

    // Safety fallback: reveal anything still hidden when user stops near bottom
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        document.querySelectorAll<HTMLElement>(".m5c-rv:not(.m5c-in)").forEach((el) => {
          el.classList.add("m5c-in");
          io.unobserve(el);
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
