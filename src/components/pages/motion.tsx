"use client";

import { useEffect } from "react";

/**
 * Arms scroll-reveal, count-up numbers and the step-line draw for the home page.
 * Elements opt in with data-reveal, data-count or data-steps. Content that is
 * already on screen at load is left alone, so there is no flash.
 */
export function HomeMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? "";
      const t0 = performance.now();
      const dur = 1400;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const v = Math.round(target * (1 - Math.pow(1 - k, 3)));
        el.textContent = v.toLocaleString("en-IN") + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          io.unobserve(el);
          if (el.hasAttribute("data-steps")) el.classList.add("in-line");
          else if (el.dataset.count) countUp(el);
          else el.classList.add("in");
        }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    let i = 0;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.dataset.armed) return;
      el.dataset.armed = "1";
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.classList.add("reveal");
      el.style.transitionDelay = (i++ % 4) * 80 + "ms";
      io.observe(el);
    });

    document.querySelectorAll<HTMLElement>("[data-steps]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        return;
      }
      el.classList.add("line-armed");
      io.observe(el);
    });

    document.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
      const m = (el.textContent ?? "").match(/^([\d,]+)(.*)$/);
      if (!m) return;
      el.dataset.count = m[1].replace(/,/g, "");
      el.dataset.suffix = m[2];
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
